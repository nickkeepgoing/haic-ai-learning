import "server-only";
import { db } from "@/lib/db";
import { getUser, type User } from "@/lib/auth";
import { ALL_LESSONS, LESSON_IDS, percent, type LessonProgress, type ProgressMap, type Seen } from "@/lib/content";
import { addWatch, type Watch } from "@/lib/proof";
import type { Level } from "@/data/courses";

/*
 * ข้อมูลที่เก็บต่อคน (ทุกฟังก์ชันรับ userId ที่ได้จาก session เท่านั้น)
 *   prog:{id}  = hash  lessonId -> {"startedAt":..,"doneAt":..}
 *   notes:{id} = hash  lessonId -> ข้อความโน้ต (ส่วนตัว ไม่แสดงให้ทีม)
 *   watch:{id} = hash  lessonId -> {"secs":เวลาที่คลิปเล่นจริง,"at":..} (ทีมเห็น)
 *   links:{id} = hash  url -> เวลาที่เปิดล่าสุด (ทีมเห็น)
 */
export const NOTE_MAX = 5000;

export async function getProgress(userId: string): Promise<ProgressMap> {
  const raw = await db().hgetall(`prog:${userId}`);
  const out: ProgressMap = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!LESSON_IDS.has(k)) continue;
    try {
      out[k] = JSON.parse(v) as LessonProgress;
    } catch {}
  }
  return out;
}

async function touch(userId: string, lessonId: string) {
  await db().hset(`user:${userId}`, { lastLesson: lessonId, lastActive: String(Date.now()) });
}

/** เปิดบทเรียน: ตั้งเวลาเริ่ม (ครั้งแรก) และบทล่าสุด */
export async function markStarted(userId: string, lessonId: string) {
  const cur = await db().hget(`prog:${userId}`, lessonId);
  const p: LessonProgress = cur ? JSON.parse(cur) : {};
  if (!p.startedAt) {
    p.startedAt = Date.now();
    await db().hset(`prog:${userId}`, { [lessonId]: JSON.stringify(p) });
  }
  await touch(userId, lessonId);
  return p;
}

/** เรียนจบ / ยกเลิกเรียนจบ */
export async function setDone(userId: string, lessonId: string, done: boolean) {
  const cur = await db().hget(`prog:${userId}`, lessonId);
  const p: LessonProgress = cur ? JSON.parse(cur) : {};
  const now = Date.now();
  if (done) {
    p.startedAt ??= now;
    p.doneAt = now;
    p.secs = (await getWatch(userId, lessonId))?.secs ?? 0;
  } else delete p.doneAt;
  await db().hset(`prog:${userId}`, { [lessonId]: JSON.stringify(p) });
  await touch(userId, lessonId);
  return p;
}

/* ---------- ดูจริงไหม ---------- */
async function getWatch(userId: string, lessonId: string): Promise<Watch | undefined> {
  const v = await db().hget(`watch:${userId}`, lessonId);
  return v ? JSON.parse(v) : undefined;
}
export async function addWatched(userId: string, lessonId: string, secs: number) {
  const w = addWatch(await getWatch(userId, lessonId), secs, Date.now());
  await db().hset(`watch:${userId}`, { [lessonId]: JSON.stringify(w) });
  await touch(userId, lessonId);
  return w.secs;
}
export async function markOpened(userId: string, url: string) {
  const now = String(Date.now());
  await db().hset(`links:${userId}`, { [url]: now });
  await db().hset(`user:${userId}`, { lastActive: now });
}
export async function getSeen(userId: string): Promise<Seen> {
  const [watch, links] = await Promise.all([db().hgetall(`watch:${userId}`), db().hgetall(`links:${userId}`)]);
  return {
    watch: Object.fromEntries(Object.entries(watch).map(([k, v]) => [k, JSON.parse(v) as Watch])),
    links: Object.fromEntries(Object.entries(links).map(([k, v]) => [k, Number(v)])),
  };
}

export async function getNotes(userId: string): Promise<Record<string, string>> {
  return db().hgetall(`notes:${userId}`);
}
export async function getNote(userId: string, lessonId: string) {
  return (await db().hget(`notes:${userId}`, lessonId)) ?? "";
}
export async function saveNote(userId: string, lessonId: string, text: string) {
  if (text.trim() === "") await db().hdel(`notes:${userId}`, lessonId);
  else await db().hset(`notes:${userId}`, { [lessonId]: text });
  await db().hset(`user:${userId}`, { lastActive: String(Date.now()) });
}

export async function setLevel(userId: string, level: Level) {
  await db().hset(`user:${userId}`, { level: String(level) });
}

/** นำเข้าข้อมูลเก่าจาก localStorage "haic-clips-v1" ({lv, done:{id:true}}) */
export async function importLegacy(userId: string, done: string[]) {
  const prog = await getProgress(userId);
  const now = Date.now();
  const add: Record<string, string> = {};
  let n = 0;
  for (const id of done) {
    if (!LESSON_IDS.has(id) || prog[id]?.doneAt) continue;
    add[id] = JSON.stringify({ startedAt: prog[id]?.startedAt ?? now, doneAt: now, imported: true });
    n++;
  }
  if (n) await db().hset(`prog:${userId}`, add);
  return n;
}

/** สมาชิกในทีมเดียวกัน (ไม่มีโน้ต ไม่มี PIN) */
export type MemberSummary = { id: string; nick: string; percent: number; done: number; lastLesson?: string; lastActive?: number; isMe: boolean };

export async function teamSummary(me: User): Promise<MemberSummary[]> {
  const ids = await db().smembers(`team:${me.teamId}`);
  const rows = await Promise.all(
    ids.map(async (id): Promise<MemberSummary | null> => {
      const u = await getUser(id);
      if (!u || u.teamId !== me.teamId) return null;
      const prog = await getProgress(id);
      return {
        id,
        nick: u.nick,
        percent: percent(prog),
        done: ALL_LESSONS.filter((l) => prog[l.id]?.doneAt).length,
        lastLesson: u.lastLesson,
        lastActive: u.lastActive,
        isMe: id === me.id,
      };
    }),
  );
  // เรียงตามชื่อ (ไม่จัดอันดับตามคะแนน)
  return rows.filter((r): r is MemberSummary => r !== null).sort((a, b) => a.nick.localeCompare(b.nick, "th"));
}

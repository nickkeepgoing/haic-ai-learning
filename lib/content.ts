import { COURSES, EXAM_DATE, TOPICS, type Course, type Lesson, type Level, type TopicId } from "@/data/courses";
import { proofOf, type Watch } from "@/lib/proof";

export type FlatLesson = Lesson & { course: Course; n: number; indexInCourse: number };

export const ALL_LESSONS: FlatLesson[] = COURSES.flatMap((course) =>
  course.lessons.map((l, i) => ({ ...l, course, indexInCourse: i, n: 0 })),
).map((l, i) => ({ ...l, n: i + 1 }));

export const LESSON_IDS = new Set(ALL_LESSONS.map((l) => l.id));

export const getLesson = (id: string) => ALL_LESSONS.find((l) => l.id === id);
export const getCourse = (id: string) => COURSES.find((c) => c.id === id);

export const topicNo = (id: TopicId) => TOPICS.findIndex((t) => t.id === id) + 1;
export const lessonsOf = (id: TopicId) => ALL_LESSONS.filter((l) => l.topic === id);
export const topicsOf = (c: Course) => TOPICS.filter((t) => c.lessons.some((l) => l.topic === t.id));

// คำที่เบราว์เซอร์ชอบตัดกลาง (| คือจุดที่ห้ามขึ้นบรรทัดใหม่) เจอคำใหม่ให้เพิ่มที่นี่
const COMPOUNDS = ["คำ|ตอบ", "มือ|ใหม่", "บท|เรียน", "ลงมือ|ทำ", "ตาม|เวลา", "ระบบ|แนะนำ", "ครั้ง|แรก", "ค่า|เฉลี่ย", "ผู้|ใช้", "ทั้ง|ทีม", "ตรง|ไหน"].map((w) => [w.replace("|", ""), w.replace("|", "\u2060")]);
/** ใช้ตอนแสดงข้อความ ไม่ให้คำประสมขาดคนละบรรทัด */
export const glue = (text: string) => COMPOUNDS.reduce((t, [from, to]) => t.replaceAll(from, to), text);

/* ---------- ค้นหา ---------- */
/** ให้ค้นด้วยชื่อหัวข้อหรือตัวย่อได้ เช่น "ml" */
const topicText = (id: TopicId) => `${id} ${TOPICS.find((t) => t.id === id)!.name}`;
const wordsOf = (q: string) => q.normalize("NFC").toLowerCase().split(/\s+/).filter(Boolean);

/** ค้นหาบทเรียน: ต้องพบทุกคำที่พิมพ์ บทที่ชื่อตรงมาก่อน (ไม่พิมพ์อะไร = ทุกบท) */
export function searchLessons(q: string): FlatLesson[] {
  const words = wordsOf(q);
  const inName = (l: FlatLesson) => words.every((w) => l.name.toLowerCase().includes(w));
  return ALL_LESSONS.filter((l) => {
    const text = [l.name, l.title, l.by, l.todo, l.course.name, l.id, topicText(l.topic)].join(" ").toLowerCase();
    return words.every((w) => text.includes(w));
  }).sort((a, b) => Number(inName(b)) - Number(inName(a)));
}

/* ---------- YouTube ---------- */
export type Video = { videoId?: string; listId?: string; thumbId?: string; embed: string; watch: string };

export function parseVideo(l: Lesson): Video | null {
  let u: URL;
  try {
    u = new URL(l.url);
  } catch {
    return null;
  }
  if (!/(^|\.)youtube\.com$/.test(u.hostname)) return null;
  const v = u.searchParams.get("v") ?? undefined;
  const list = u.searchParams.get("list") ?? undefined;
  if (!v && !list) return null;
  return {
    videoId: v,
    listId: list,
    thumbId: v ?? l.thumb,
    embed: v
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v)}?rel=0&enablejsapi=1`
      : `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(list!)}&rel=0&enablejsapi=1`,
    watch: l.url,
  };
}

export const thumbUrl = (l: Lesson) => {
  const v = parseVideo(l);
  return v?.thumbId ? `https://i.ytimg.com/vi/${v.thumbId}/hqdefault.jpg` : null;
};

/** ความยาวคลิป เช่น 25 นาที, 4 ชม., 25 ชม. 37 นาที */
export const fmtMins = (m?: number) =>
  !m ? undefined : m < 60 ? `${m} นาที` : `${Math.floor(m / 60)} ชม.${m % 60 ? ` ${m % 60} นาที` : ""}`;
export const courseBy = (c: Course) => [...new Set(c.lessons.map((l) => l.by))].join(", ");

/* ---------- สถานะบทเรียน ---------- */
/** secs = เวลาดูตอนกดเรียนจบ (ไม่มี = กดจบก่อนมีระบบเก็บเวลาดู) */
export type LessonProgress = { startedAt?: number; doneAt?: number; secs?: number };
export type ProgressMap = Record<string, LessonProgress>;
export type Status = "new" | "started" | "done";

export const statusOf = (p?: LessonProgress): Status => (p?.doneAt ? "done" : p?.startedAt ? "started" : "new");
export const STATUS_LABEL: Record<Status, string> = { new: "ยังไม่เริ่ม", started: "กำลังเรียน", done: "เรียนจบ" };
export const isSkippable = (l: Lesson, level: Level, p?: LessonProgress) => l.start < level && statusOf(p) !== "done";

export const doneCount = (prog: ProgressMap, lessons: Lesson[] = ALL_LESSONS) =>
  lessons.filter((l) => statusOf(prog[l.id]) === "done").length;

export const percent = (prog: ProgressMap, lessons: Lesson[] = ALL_LESSONS) =>
  lessons.length ? Math.round((doneCount(prog, lessons) / lessons.length) * 100) : 0;

/** ความยาวที่แสดงให้ผู้เรียนเห็น: คำแนะนำว่าดูแค่ไหนมาก่อนความยาวจริง */
export const lengthLabel = (l: Lesson) => l.watch ?? fmtMins(l.mins) ?? "เพลย์ลิสต์";

/* ---------- คลิปในบทเรียน ---------- */
export type Clip = { key: string; title: string; by?: string; url: string; thumb: string | null; embed: string; main?: boolean };
export type Links = { label: string; url: string }[];

const ytThumb = (id?: string) => (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null);
const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
function toClip(l: Lesson, url: string, title: string, by?: string, main?: boolean): Clip | null {
  const v = parseVideo({ ...l, url, thumb: main ? l.thumb : undefined });
  return v && { key: v.videoId ?? v.listId!, title, by, url, thumb: ytThumb(v.thumbId), embed: v.embed, main };
}

/** คลิปทั้งหมดของบท แยกไทย/อังกฤษ (ไม่ซ้ำ) และลิงก์ที่ไม่ใช่คลิป */
export function clipsOf(l: Lesson) {
  const main = toClip(l, l.url, l.title, l.by, true);
  const th: Clip[] = [];
  const en: Clip[] = [];
  const links: Links = [];
  const add = (list: Clip[], c: Clip | null) => c && ![...th, ...en].some((x) => x.key === c.key) && list.push(c);
  add(l.lang === "อังกฤษ" ? en : th, main);
  for (const m of l.more) {
    const c = toClip(l, m.url, m.label.replace(/^(ไทย|EN): /, ""));
    if (c) add(m.label.startsWith("EN") ? en : th, c);
    else links.push(m);
  }
  for (const c of l.en?.clips ?? []) add(en, toClip(l, watchUrl(c.id), c.title, c.by));
  return { main, th, en, links, coursera: l.en?.coursera ?? [] };
}

/* ---------- ดูจริงไหม ---------- */
export const courseraUrl = (path: string) => `https://www.coursera.org/${path}`;

/** ลิงก์นอกเว็บทั้งหมดของบท */
export function linksOf(l: Lesson): Links {
  const c = clipsOf(l);
  return [
    { label: l.title, url: l.url },
    ...[...c.th, ...c.en].filter((x) => !x.main).map((x) => ({ label: x.title, url: x.url })),
    ...c.links,
    ...c.coursera.map((x) => ({ label: `Coursera: ${x.title}`, url: courseraUrl(x.path) })),
  ];
}
export const ALL_LINKS = new Set(ALL_LESSONS.flatMap((l) => linksOf(l).map((x) => x.url)));

/** watch = lessonId -> เวลาดู, links = url -> เวลาที่เปิดล่าสุด */
export type Seen = { watch: Record<string, Watch>; links: Record<string, number> };

/** หลักฐานการเรียนของ 1 บท */
export function lessonProof(l: Lesson, p: LessonProgress | undefined, seen: Seen) {
  const opened = linksOf(l).filter((x) => seen.links[x.url]);
  const isClip = !!parseVideo(l);
  return {
    opened,
    ...proofOf({ isClip, goal: isClip && !l.watch ? l.mins : undefined, secs: seen.watch[l.id]?.secs ?? 0, opened: opened.length, done: !!p?.doneAt, tracked: p?.secs !== undefined }),
  };
}

/* ---------- สื่ออังกฤษทั้งเว็บ ---------- */
export type EnglishItem = { key: string; kind: "youtube" | "coursera"; title: string; by?: string; long?: boolean; url: string; thumb: string | null; topic: TopicId; lessons: { id: string; name: string }[] };

export const ENGLISH: EnglishItem[] = (() => {
  const out = new Map<string, EnglishItem>();
  for (const l of ALL_LESSONS) {
    const { en, coursera } = clipsOf(l);
    const ref = { id: l.id, name: l.name };
    const put = (key: string, item: Omit<EnglishItem, "key" | "topic" | "lessons">) => {
      const old = out.get(key);
      if (old) old.lessons.push(ref);
      else out.set(key, { ...item, key, topic: l.topic, lessons: [ref] });
    };
    for (const c of en) put(c.key, { kind: "youtube", title: c.title, by: c.by, url: c.url, thumb: c.thumb });
    for (const c of coursera) put(c.path, { kind: "coursera", title: c.title, by: c.by, long: c.long, url: courseraUrl(c.path), thumb: null });
  }
  return [...out.values()];
})();

/** คลิปเปิดในตัวเล่นของบท ส่วน Coursera เปิดเว็บนอก */
export const englishHref = (e: EnglishItem) => (e.kind === "youtube" ? `/lessons/${e.lessons[0].id}?clip=${e.key}` : e.url);

export function searchEnglish(q: string): EnglishItem[] {
  const words = wordsOf(q);
  if (!words.length) return [];
  return ENGLISH.filter((e) => {
    const text = [e.title, e.by, e.kind, "english อังกฤษ", topicText(e.topic), ...e.lessons.map((l) => l.name)].join(" ").toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

/** วันที่แบบไทย เช่น "15 ก.พ. 2570" หรือ "18–21 มี.ค. 2570" เป็นเที่ยงคืนของวันแรก หรือวันสุดท้ายถ้า last (เวลาไทย) */
const MONTHS = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
export function parseThaiDate(s: string, last = false) {
  const [day, month, year] = s.split(" ");
  const m = MONTHS.indexOf(month);
  return m < 0 ? NaN : Date.UTC(Number(year) - 543, m, parseInt(last ? day.split("–").pop()! : day, 10)) - 7 * 3_600_000;
}

/** บทแรกที่แนะนำตามระดับพื้นฐาน */
export const recommendedStart = (level: Level) => ALL_LESSONS.find((l) => l.start >= level) ?? ALL_LESSONS[0];

/** บทที่ปุ่ม "เรียนต่อ" ควรพาไป */
export function continueLesson(prog: ProgressMap, level: Level, lastLesson?: string): FlatLesson | null {
  const last = lastLesson ? getLesson(lastLesson) : undefined;
  if (last && statusOf(prog[last.id]) !== "done") return last;
  const todo = ALL_LESSONS.filter((l) => statusOf(prog[l.id]) !== "done");
  // บทล่าสุดเรียนจบแล้ว: ไปบทถัดจากบทนั้นก่อน
  const after = last && todo.find((l) => l.n > last.n && l.start >= level);
  if (after) return after;
  return todo.find((l) => l.start >= level) ?? todo[0] ?? null;
}

/** จำนวนวันที่เหลือถึงวันคัดเลือก (เวลาไทย) */
export const daysLeft = (now = Date.now()) => Math.ceil((EXAM_DATE - now) / 86_400_000);
/** จำนวนวันตามปฏิทินไทย: 0 = วันนี้, ติดลบ = ผ่านแล้ว */
export const daysUntil = (t: number, now = Date.now()) => Math.ceil((t - now) / 86_400_000);

const TH_DATE = new Intl.DateTimeFormat("th-TH", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Bangkok" });
const TH_DATETIME = new Intl.DateTimeFormat("th-TH", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Bangkok" });
export const fmtDate = (t?: number) => (t ? TH_DATE.format(t) : "");
export const fmtDateTime = (t?: number) => (t ? TH_DATETIME.format(t) : "");

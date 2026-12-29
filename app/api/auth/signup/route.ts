import { body, fail, json } from "@/lib/api";
import { createUser, ipLimited, normNick, sameOrigin, startSession, teamIdFor, validNick, validPin } from "@/lib/auth";
import { recommendedStart } from "@/lib/content";
import type { Level } from "@/data/courses";

export async function POST(req: Request) {
  if (!(await sameOrigin())) return fail(403, "คำขอไม่ได้มาจากเว็บนี้");
  if (await ipLimited("auth")) return fail(429, "ลองหลายครั้งเกินไป รอ 15 นาทีแล้วลองใหม่");
  const b = await body<{ team: string; nick: string; pin: string; level: number }>(req);
  if (!b) return fail(400, "ข้อมูลไม่ถูกต้อง");
  const teamId = teamIdFor(String(b.team ?? ""));
  if (!teamId) return fail(400, "รหัสทีมไม่ถูกต้อง");
  const nick = normNick(String(b.nick ?? ""));
  if (!validNick(nick)) return fail(400, "ชื่อเล่นต้องยาว 1–20 ตัวอักษร");
  const pin = String(b.pin ?? "");
  if (!validPin(pin)) return fail(400, "PIN ต้องเป็นตัวเลข 6 หลัก");
  const level = Number(b.level);
  if (![0, 1, 2].includes(level)) return fail(400, "กรุณาเลือกพื้นฐาน");
  const id = await createUser(teamId, nick, pin, level as Level);
  if (!id) return fail(409, "ชื่อเล่นนี้มีคนใช้แล้วในทีม ลองเข้าสู่ระบบ หรือใช้ชื่ออื่น");
  await startSession(id);
  return json({ ok: true, start: recommendedStart(level as Level).id });
}

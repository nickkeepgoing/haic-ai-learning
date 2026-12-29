import { body, fail, json } from "@/lib/api";
import { checkLogin, ipLimited, normNick, sameOrigin, startSession, teamIdFor, validPin } from "@/lib/auth";

export async function POST(req: Request) {
  if (!(await sameOrigin())) return fail(403, "คำขอไม่ได้มาจากเว็บนี้");
  if (await ipLimited("auth")) return fail(429, "ลองหลายครั้งเกินไป รอ 15 นาทีแล้วลองใหม่");
  const b = await body<{ team: string; nick: string; pin: string }>(req);
  if (!b) return fail(400, "ข้อมูลไม่ถูกต้อง");
  const teamId = teamIdFor(String(b.team ?? ""));
  const nick = normNick(String(b.nick ?? ""));
  const pin = String(b.pin ?? "");
  if (!teamId || !nick || !validPin(pin)) return fail(401, "รหัสทีม ชื่อเล่น หรือ PIN ไม่ถูกต้อง");
  const r = await checkLogin(teamId, nick, pin);
  if (!r.ok) {
    if (r.reason === "locked") return fail(429, "ใส่ PIN ผิดหลายครั้งเกินไป บัญชีนี้ถูกพักไว้ 15 นาที");
    return fail(401, `รหัสทีม ชื่อเล่น หรือ PIN ไม่ถูกต้อง (ลองได้อีก ${r.left} ครั้ง)`);
  }
  await startSession(r.userId);
  return json({ ok: true });
}

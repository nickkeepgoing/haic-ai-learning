import { fail, json } from "@/lib/api";
import { currentUser } from "@/lib/auth";
import { getProgress } from "@/lib/store";

/** ข้อมูลของฉันเอง (ไม่มี PIN) */
export async function GET() {
  const u = await currentUser();
  if (!u) return fail(401, "กรุณาเข้าสู่ระบบใหม่");
  return json({ ok: true, user: { nick: u.nick, level: u.level, lastLesson: u.lastLesson }, progress: await getProgress(u.id) });
}

import { fail, json } from "@/lib/api";
import { endSession, sameOrigin } from "@/lib/auth";

export async function POST() {
  if (!(await sameOrigin())) return fail(403, "คำขอไม่ได้มาจากเว็บนี้");
  await endSession();
  return json({ ok: true });
}

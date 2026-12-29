import { body, fail, json, requireUser } from "@/lib/api";
import { LESSON_IDS } from "@/lib/content";
import { setDone } from "@/lib/store";

export async function PUT(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const u = await requireUser();
  if (u instanceof Response) return u;
  const { id } = await ctx.params;
  if (!LESSON_IDS.has(id)) return fail(404, "ไม่พบบทเรียน");
  const b = await body<{ done: boolean }>(req);
  if (!b || typeof b.done !== "boolean") return fail(400, "ข้อมูลไม่ถูกต้อง");
  return json({ ok: true, progress: await setDone(u.id, id, b.done) });
}

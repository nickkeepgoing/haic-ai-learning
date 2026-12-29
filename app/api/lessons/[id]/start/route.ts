import { fail, json, requireUser } from "@/lib/api";
import { LESSON_IDS } from "@/lib/content";
import { markStarted } from "@/lib/store";

export async function POST(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const u = await requireUser();
  if (u instanceof Response) return u;
  const { id } = await ctx.params;
  if (!LESSON_IDS.has(id)) return fail(404, "ไม่พบบทเรียน");
  return json({ ok: true, progress: await markStarted(u.id, id) });
}

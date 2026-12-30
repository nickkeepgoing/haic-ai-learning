import { body, fail, json, requireUser } from "@/lib/api";
import { LESSON_IDS } from "@/lib/content";
import { addWatched } from "@/lib/store";

/** เวลาที่คลิปเล่นเพิ่มขึ้น (วินาที) ส่งมาเป็นระยะระหว่างดู */
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const u = await requireUser();
  if (u instanceof Response) return u;
  const { id } = await ctx.params;
  if (!LESSON_IDS.has(id)) return fail(404, "ไม่พบบทเรียน");
  const b = await body<{ secs: number }>(req);
  if (!b || typeof b.secs !== "number" || !(b.secs > 0)) return fail(400, "ข้อมูลไม่ถูกต้อง");
  return json({ ok: true, secs: await addWatched(u.id, id, b.secs) });
}

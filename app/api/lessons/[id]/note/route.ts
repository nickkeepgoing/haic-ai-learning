import { body, fail, json, requireUser } from "@/lib/api";
import { LESSON_IDS } from "@/lib/content";
import { NOTE_MAX, saveNote } from "@/lib/store";

export async function PUT(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const u = await requireUser();
  if (u instanceof Response) return u;
  const { id } = await ctx.params;
  if (!LESSON_IDS.has(id)) return fail(404, "ไม่พบบทเรียน");
  const b = await body<{ text: string }>(req, NOTE_MAX * 4 + 100);
  if (!b || typeof b.text !== "string") return fail(400, "ข้อมูลไม่ถูกต้อง");
  if (b.text.length > NOTE_MAX) return fail(413, `โน้ตยาวได้ไม่เกิน ${NOTE_MAX} ตัวอักษร`);
  await saveNote(u.id, id, b.text);
  return json({ ok: true, savedAt: Date.now() });
}

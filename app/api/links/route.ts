import { body, fail, json, requireUser } from "@/lib/api";
import { ALL_LINKS } from "@/lib/content";
import { markOpened } from "@/lib/store";

/** เปิดลิงก์นอกเว็บ: รับเฉพาะลิงก์ที่อยู่ในบทเรียน */
export async function POST(req: Request) {
  const u = await requireUser();
  if (u instanceof Response) return u;
  const b = await body<{ url: string }>(req);
  if (!b || typeof b.url !== "string" || !ALL_LINKS.has(b.url)) return fail(400, "ข้อมูลไม่ถูกต้อง");
  await markOpened(u.id, b.url);
  return json({ ok: true });
}

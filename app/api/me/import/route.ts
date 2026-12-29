import { body, fail, json, requireUser } from "@/lib/api";
import { importLegacy } from "@/lib/store";
import type { Level } from "@/data/courses";

/** นำเข้าความคืบหน้าเดิมจาก localStorage "haic-clips-v1" */
export async function POST(req: Request) {
  const u = await requireUser();
  if (u instanceof Response) return u;
  const b = await body<{ done: unknown; lv: unknown }>(req);
  if (!b || !Array.isArray(b.done) || b.done.length > 100) return fail(400, "ข้อมูลไม่ถูกต้อง");
  const done = b.done.filter((x): x is string => typeof x === "string");
  const lv = Number(b.lv);
  const n = await importLegacy(u.id, done, [0, 1, 2].includes(lv) ? (lv as Level) : undefined);
  return json({ ok: true, imported: n });
}

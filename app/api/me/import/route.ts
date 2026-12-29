import { body, fail, json, requireUser } from "@/lib/api";
import { importLegacy } from "@/lib/store";

/** นำเข้าความคืบหน้าเดิมจาก localStorage "haic-clips-v1" (ไม่แตะระดับพื้นฐานที่เลือกตอนสมัคร) */
export async function POST(req: Request) {
  const u = await requireUser();
  if (u instanceof Response) return u;
  const b = await body<{ done: unknown }>(req);
  if (!b || !Array.isArray(b.done) || b.done.length > 100) return fail(400, "ข้อมูลไม่ถูกต้อง");
  const done = b.done.filter((x): x is string => typeof x === "string");
  const n = await importLegacy(u.id, done);
  return json({ ok: true, imported: n });
}

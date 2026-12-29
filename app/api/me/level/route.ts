import { body, fail, json, requireUser } from "@/lib/api";
import { setLevel } from "@/lib/store";
import type { Level } from "@/data/courses";

export async function PUT(req: Request) {
  const u = await requireUser();
  if (u instanceof Response) return u;
  const b = await body<{ level: number }>(req);
  const level = Number(b?.level);
  if (![0, 1, 2].includes(level)) return fail(400, "ระดับไม่ถูกต้อง");
  await setLevel(u.id, level as Level);
  return json({ ok: true });
}

import { body, fail, json, requireUser } from "@/lib/api";
import { avatarUrl, deleteAvatar, parseJpeg, saveAvatar } from "@/lib/avatar";

/** เปลี่ยนรูปโปรไฟล์ของฉัน */
export async function PUT(req: Request) {
  const u = await requireUser();
  if (u instanceof Response) return u;
  const jpg = parseJpeg((await body<{ image: string }>(req, 150_000))?.image);
  if (!jpg) return fail(400, "รูปไม่ถูกต้องหรือใหญ่เกินไป");
  await saveAvatar(u.id, jpg);
  return json({ ok: true, url: await avatarUrl(u.id) });
}

/** ลบรูป กลับไปใช้ตัวอักษรแรกของชื่อ */
export async function DELETE() {
  const u = await requireUser();
  if (u instanceof Response) return u;
  await deleteAvatar(u.id);
  return json({ ok: true });
}

import { fail } from "@/lib/api";
import { currentUser, getUser } from "@/lib/auth";
import { readAvatar } from "@/lib/avatar";

/** รูปโปรไฟล์ เห็นเฉพาะคนในทีมเดียวกัน */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const me = await currentUser();
  if (!me) return fail(401, "กรุณาเข้าสู่ระบบใหม่");
  const { id } = await params;
  const owner = id === me.id ? me : await getUser(id);
  const jpg = owner?.teamId === me.teamId ? await readAvatar(id) : null;
  if (!jpg) return fail(404, "ไม่พบรูป");
  return new Response(new Uint8Array(jpg), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, max-age=86400" } });
}

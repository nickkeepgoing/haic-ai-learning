import "server-only";
import { db } from "@/lib/db";

/*
 * รูปโปรไฟล์: avatar:{id} = hash { v: เวลาที่เปลี่ยน, jpg: รูป JPEG แบบ base64 }
 * เบราว์เซอร์ย่อรูปเป็น 256x256 ก่อนส่ง จึงเก็บใน Redis ได้โดยไม่ต้องมีที่เก็บไฟล์
 */
export const AVATAR_MAX = 100_000; // ไบต์ หลังถอด base64

/** ที่อยู่รูป (เปลี่ยนตามเวอร์ชัน เบราว์เซอร์จึงไม่ค้างรูปเก่า) หรือ undefined ถ้ายังไม่มีรูป */
export async function avatarUrl(userId: string) {
  const v = await db().hget(`avatar:${userId}`, "v");
  return v ? `/api/avatar/${userId}?v=${v}` : undefined;
}
export async function readAvatar(userId: string) {
  const jpg = await db().hget(`avatar:${userId}`, "jpg");
  return jpg ? Buffer.from(jpg, "base64") : null;
}
export async function saveAvatar(userId: string, jpg: Buffer) {
  await db().hset(`avatar:${userId}`, { v: String(Date.now()), jpg: jpg.toString("base64") });
}
export const deleteAvatar = (userId: string) => db().del(`avatar:${userId}`);

/** รับเฉพาะ JPEG จริง (ตรวจจากไบต์ ไม่เชื่อชนิดที่ผู้ส่งบอก) */
export function parseJpeg(dataUrl: unknown): Buffer | null {
  const m = typeof dataUrl === "string" && /^data:image\/jpeg;base64,([A-Za-z0-9+/]+={0,2})$/.exec(dataUrl);
  if (!m) return null;
  const b = Buffer.from(m[1], "base64");
  const jpeg = b.length > 100 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff && b.at(-2) === 0xff && b.at(-1) === 0xd9;
  return jpeg && b.length <= AVATAR_MAX ? b : null;
}

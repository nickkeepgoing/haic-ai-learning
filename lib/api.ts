import "server-only";
import { NextResponse } from "next/server";
import { currentUser, sameOrigin, type User } from "@/lib/auth";

export const json = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
export const fail = (status: number, error: string) => json({ ok: false, error }, status);

/** อ่าน JSON body แบบปลอดภัย (จำกัดขนาด) */
export async function body<T>(req: Request, max = 20_000): Promise<Partial<T> | null> {
  const text = await req.text();
  if (text.length > max) return null;
  try {
    const v = JSON.parse(text);
    return v && typeof v === "object" ? v : null;
  } catch {
    return null;
  }
}

/** ทุก API ที่แก้ข้อมูล: ต้องมาจากเว็บเดียวกัน และต้องมี session ที่ถูกต้อง */
export async function requireUser(): Promise<User | Response> {
  if (!(await sameOrigin())) return fail(403, "คำขอไม่ได้มาจากเว็บนี้");
  const u = await currentUser();
  return u ?? fail(401, "กรุณาเข้าสู่ระบบใหม่");
}

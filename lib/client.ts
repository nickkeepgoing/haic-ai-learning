"use client";
/** เรียก API ของเว็บ (ส่ง cookie อัตโนมัติ) */
export async function api<T = { ok: boolean }>(path: string, method: string, data?: unknown): Promise<T & { ok: boolean; error?: string }> {
  try {
    const r = await fetch(path, {
      method,
      headers: data ? { "Content-Type": "application/json" } : undefined,
      body: data ? JSON.stringify(data) : undefined,
      credentials: "same-origin",
      cache: "no-store",
    });
    const j = await r.json().catch(() => ({}));
    return { ok: r.ok && j.ok !== false, ...j, ...(r.ok ? {} : { ok: false }) };
  } catch {
    return { ok: false, error: "เชื่อมต่อไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง" } as T & { ok: boolean; error?: string };
  }
}

/** ออกจากระบบ แล้วกลับไปหน้าเข้าสู่ระบบ */
export async function logout() {
  await api("/api/auth/logout", "POST");
  window.location.href = "/login";
}

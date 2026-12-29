import { NextResponse, type NextRequest } from "next/server";

// ยังไม่มี session cookie → ไปหน้าเข้าสู่ระบบทันที (หน้าแต่ละหน้ายังตรวจ session จริงที่เซิร์ฟเวอร์อีกชั้น)
export function proxy(req: NextRequest) {
  if (!req.cookies.has("haic_session")) return NextResponse.redirect(new URL("/login", req.url));
  return NextResponse.next();
}

export const config = { matcher: ["/", "/courses/:path*", "/lessons/:path*", "/search", "/english", "/team", "/me"] };

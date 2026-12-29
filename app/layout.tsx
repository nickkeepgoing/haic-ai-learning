import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Anuphan } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { IconLogo } from "@/components/Icons";
import { currentUser } from "@/lib/auth";

const anuphan = Anuphan({ subsets: ["thai", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-anuphan", display: "swap" });

export const metadata: Metadata = {
  title: { default: "HAIC เรียน AI", template: "%s · HAIC เรียน AI" },
  description: "คอร์สเรียน AI และ Machine Learning 4 คอร์ส 15 บทเรียน สำหรับทีมที่จะแข่ง HAIC",
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#18171e" },
  ],
};

// ตั้งธีมก่อนหน้าแสดงผล เพื่อไม่ให้กะพริบ
const themeScript = `try{var t=localStorage.getItem('haic-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser().catch(() => null);
  return (
    <html lang="th" className={anuphan.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">ข้ามไปที่เนื้อหา</a>
        <header className="topbar">
          <div className="wrap topbar-in">
            <Link href="/" className="brand">
              <span className="brand-mark"><IconLogo /></span>
              HAIC เรียน AI
            </Link>
            {user && <Nav variant="top" />}
            <div className="top-actions">
              <ThemeToggle />
              {user && (
                <Link href="/me" className="me-link" aria-label={`บัญชีของฉัน: ${user.nick}`}>
                  <span className="avatar" aria-hidden="true">{[...user.nick][0]?.toUpperCase()}</span>
                  <span>{user.nick}</span>
                </Link>
              )}
            </div>
          </div>
        </header>
        <main id="main" className="wrap">{children}</main>
        {user && <Nav variant="bottom" />}
      </body>
    </html>
  );
}

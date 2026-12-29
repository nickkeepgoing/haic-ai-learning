import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AccountMenu } from "@/components/AccountMenu";
import { SearchBox } from "@/components/SearchBox";
import { IconSearch } from "@/components/Icons";
import { COMPETITION, LEVELS } from "@/data/courses";
import { currentUser } from "@/lib/auth";

const font = Noto_Sans_Thai({ subsets: ["thai", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-main", display: "swap" });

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
    { media: "(prefers-color-scheme: dark)", color: "#16181c" },
  ],
};

// ตั้งธีมก่อนหน้าแสดงผล เพื่อไม่ให้กะพริบ
const themeScript = `try{var t=localStorage.getItem('haic-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser().catch(() => null);
  return (
    <html lang="th" className={font.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">ข้ามไปที่เนื้อหา</a>
        <header className="topbar">
          <div className="wrap topbar-in">
            <Link href="/" className="brand">
              <b>HAIC</b> เรียน AI
            </Link>
            {user && <Nav variant="top" />}
            {user && <div className="top-search"><Suspense><SearchBox id="search-top" /></Suspense></div>}
            <div className="top-actions">
              {user ? (
                <>
                  <Link href="/search" className="icon-btn search-link" aria-label="ค้นหาบทเรียน"><IconSearch /></Link>
                  <AccountMenu nick={user.nick} level={LEVELS[user.level].label} />
                </>
              ) : <ThemeToggle />}
            </div>
          </div>
        </header>
        <main id="main" className="wrap">{children}</main>
        <footer className="footer">
          <div className="wrap">
            <p><b>HAIC เรียน AI</b><br />{COMPETITION.disclaimer} คลิปทั้งหมดเป็นของเจ้าของช่องบน YouTube</p>
            <nav aria-label="ลิงก์ท้ายหน้า">
              {user && <Link href="/courses">คอร์สทั้งหมด</Link>}
              <Link href="/competition">ข้อมูลการแข่ง</Link>
              <a href={COMPETITION.registerUrl} target="_blank" rel="noopener noreferrer">เว็บผู้จัด HAIC</a>
            </nav>
          </div>
        </footer>
        {user && <Nav variant="bottom" />}
      </body>
    </html>
  );
}

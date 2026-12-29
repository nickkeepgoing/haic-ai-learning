"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconBook, IconGlobe, IconHome, IconTrophy, IconUsers } from "@/components/Icons";

const ITEMS = [
  { href: "/", label: "หน้าแรก", icon: IconHome, match: (p: string) => p === "/" },
  { href: "/courses", label: "คอร์ส", icon: IconBook, match: (p: string) => p.startsWith("/courses") || p.startsWith("/lessons") },
  { href: "/english", label: "คอร์สอังกฤษ", icon: IconGlobe, match: (p: string) => p.startsWith("/english") },
  { href: "/team", label: "ทีม", icon: IconUsers, match: (p: string) => p.startsWith("/team") },
  { href: "/competition", label: "การแข่ง", icon: IconTrophy, match: (p: string) => p.startsWith("/competition") },
];

/** เมนูบน (คอม) หรือเมนูล่าง (มือถือ) */
export function Nav({ variant }: { variant: "top" | "bottom" }) {
  const path = usePathname() ?? "/";
  return (
    <nav className={variant === "top" ? "topnav" : "bottomnav"} aria-label="เมนูหลัก">
      {ITEMS.map(({ href, label, icon: Icon, match }) => (
        <Link key={href} href={href} aria-current={match(path) ? "page" : undefined}>
          {variant === "bottom" && <Icon />}
          {label}
        </Link>
      ))}
    </nav>
  );
}

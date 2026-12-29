"use client";
import { useEffect, useState } from "react";
import { IconMoon, IconSun } from "@/components/Icons";

/** สลับโหมดสว่าง/มืด และจำไว้ในเครื่อง */
export function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  useEffect(() => {
    const t = document.documentElement.dataset.theme;
    setDark(t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem("haic-theme", next ? "dark" : "light");
    } catch {}
  };
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-pressed={!!dark} aria-label={dark ? "เปลี่ยนเป็นโหมดสว่าง" : "เปลี่ยนเป็นโหมดมืด"}>
      {dark ? <IconSun /> : <IconMoon />}
    </button>
  );
}

"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { logout } from "@/lib/client";
import { Avatar } from "@/components/Avatar";
import { IconLogout, IconUser } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";

/** ปุ่มรูปโปรไฟล์ เปิดเมนูบัญชี */
export function AccountMenu({ nick, level, url }: { nick: string; level: string; url?: string }) {
  const [open, setOpen] = useState(false);
  const [out, setOut] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  return (
    <div
      className="account"
      ref={root}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button ref={button} type="button" className="icon-btn" aria-expanded={open} aria-controls="account-menu" aria-label={`บัญชีของฉัน: ${nick}`} onClick={() => setOpen(!open)}>
        <Avatar nick={nick} url={url} />
      </button>
      <div id="account-menu" className="account-menu" hidden={!open}>
        <div className="account-who">
          <Avatar nick={nick} url={url} size="md" />
          <span><b>{nick}</b><small>{level}</small></span>
        </div>
        <Link href="/me" className="menu-item" onClick={() => setOpen(false)}><IconUser /> บัญชีและรูปโปรไฟล์</Link>
        <ThemeToggle menu />
        <button type="button" className="menu-item" disabled={out} onClick={() => { setOut(true); logout(); }}><IconLogout /> {out ? "กำลังออก…" : "ออกจากระบบ"}</button>
      </div>
    </div>
  );
}

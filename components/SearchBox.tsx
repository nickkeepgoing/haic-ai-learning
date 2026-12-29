"use client";
import Form from "next/form";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { englishHref, searchEnglish, searchLessons } from "@/lib/content";
import { IconExternal, IconSearch } from "@/components/Icons";

/** ช่องค้นหาบทเรียน พิมพ์แล้วมีรายการแนะนำ กด Enter เพื่อดูผลทั้งหมด */
export function SearchBox({ id }: { id: string }) {
  const path = usePathname();
  const params = useSearchParams();
  const current = path === "/search" ? params.get("q") ?? "" : "";
  const [q, setQ] = useState(current);
  const [open, setOpen] = useState(false);
  // เปลี่ยนหน้าแล้ว: ให้ข้อความตรงกับผลค้นหาที่เห็นอยู่
  useEffect(() => {
    setQ(current);
    setOpen(false);
  }, [path, current]);
  const hits = q.trim()
    ? [
        ...searchLessons(q).slice(0, 5).map((l) => ({ key: l.id, href: `/lessons/${l.id}`, name: l.name, note: l.by, out: false })),
        ...searchEnglish(q).slice(0, 4).map((e) => ({ key: e.key, href: englishHref(e), name: e.title, note: `${e.by ?? ""} · ${e.kind === "youtube" ? "คลิปอังกฤษ" : "Coursera"}`, out: e.kind === "coursera" })),
      ]
    : [];

  return (
    <Form
      action="/search"
      role="search"
      className="search"
      onSubmit={() => setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <label htmlFor={id} className="visually-hidden">ค้นหาบทเรียน</label>
      <input id={id} name="q" type="search" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} placeholder="ค้นหา เช่น pandas" autoComplete="off" maxLength={80} />
      <button type="submit" aria-label="ค้นหา"><IconSearch /></button>
      {open && hits.length > 0 && (
        <ul className="suggest">
          {hits.map((h) => (
            <li key={h.key}>
              <Link href={h.href} onClick={() => setOpen(false)} {...(h.out ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {h.out ? <IconExternal /> : <IconSearch />}
                <span><b>{h.name}</b><small>{h.note}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Form>
  );
}

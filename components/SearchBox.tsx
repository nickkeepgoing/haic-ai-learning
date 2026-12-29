"use client";
import Form from "next/form";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { searchLessons } from "@/lib/content";
import { IconSearch } from "@/components/Icons";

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
  const hits = q.trim() ? searchLessons(q).slice(0, 6) : [];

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
      <input id={id} name="q" type="search" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} placeholder="ค้นหาบทเรียน เช่น pandas" autoComplete="off" maxLength={80} />
      <button type="submit" aria-label="ค้นหา"><IconSearch /></button>
      {open && hits.length > 0 && (
        <ul className="suggest">
          {hits.map((l) => (
            <li key={l.id}>
              <Link href={`/lessons/${l.id}`} onClick={() => setOpen(false)}>
                <IconSearch />
                <span><b>{l.name}</b><small>{l.by} · {l.course.name}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Form>
  );
}

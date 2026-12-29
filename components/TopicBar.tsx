"use client";
import { useEffect, useRef, useState } from "react";

type Item = { id: string; no: number; name: string; done: boolean };

/** แถบ 7 หัวข้อติดด้านบน บอกว่ากำลังดูหัวข้อไหน มือถือปัดซ้ายขวาได้ */
export function TopicBar({ items }: { items: Item[] }) {
  const [active, setActive] = useState("");
  const bar = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      let cur = "";
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) cur = id;
      }
      // สุดหน้าแล้ว: หัวข้อสุดท้ายอาจสั้นจนเลื่อนไปไม่ถึงด้านบน
      if (window.scrollY > 0 && innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = items[items.length - 1].id;
      setActive(cur);
    };
    const onScroll = () => { raf ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  // เลื่อนแถบให้เห็นหัวข้อที่กำลังดู
  useEffect(() => {
    const ul = bar.current;
    const a = ul?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (ul && a) ul.scrollTo({ left: a.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const openTopic = (id: string) => {
    const d = document.getElementById(id)?.querySelector("details");
    if (d) d.open = true;
  };

  return (
    <nav className="topicbar" aria-label="7 หัวข้อ">
      <ul className="wrap" ref={bar}>
        {items.map((t) => (
          <li key={t.id} data-id={t.id}>
            <a href={`#${t.id}`} aria-current={active === t.id ? "location" : undefined} onClick={() => openTopic(t.id)}>
              <span className={`topic-no${t.done ? " is-done" : ""}`}>{t.no}</span>{t.name}
              {t.done && <span className="visually-hidden"> (เรียนจบแล้ว)</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

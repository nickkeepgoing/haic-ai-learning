import type { Metadata } from "next";
import Link from "next/link";
import { requirePageUser } from "@/lib/page";
import { getProgress } from "@/lib/store";
import { searchEnglish, searchLessons, statusOf } from "@/lib/content";
import { EnglishRow } from "@/components/EnglishRow";
import { LessonRow } from "@/components/LessonRow";
import { SearchBox } from "@/components/SearchBox";

export const metadata: Metadata = { title: "ค้นหาบทเรียน" };
export const dynamic = "force-dynamic";

const FILTERS = [
  { key: "", label: "ทั้งหมด" },
  { key: "th", label: "บทเรียนภาษาไทย" },
  { key: "en", label: "ภาษาอังกฤษ" },
  { key: "todo", label: "ยังไม่จบ" },
  { key: "done", label: "เรียนจบแล้ว" },
];
const one = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function SearchPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const q = one(sp.q).trim().slice(0, 80);
  const filter = FILTERS.some((f) => f.key === one(sp.filter)) ? one(sp.filter) : "";
  const user = await requirePageUser();
  const prog = await getProgress(user.id);
  const found = searchLessons(q).filter((l) => {
    const done = statusOf(prog[l.id]) === "done";
    if (filter === "th") return l.lang === "ไทย";
    if (filter === "en") return l.lang === "อังกฤษ";
    return filter === "todo" ? !done : filter === "done" ? done : true;
  });
  // สื่ออังกฤษไม่มีสถานะเรียนจบ จึงแสดงเฉพาะตอนไม่กรองสถานะ
  const english = filter === "" || filter === "en" ? searchEnglish(q) : [];
  const href = (key: string) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (key) p.set("filter", key);
    return `/search${p.size ? `?${p}` : ""}`;
  };

  return (
    <>
      <header className="page-hero violet">
        <div className="wrap">
          <div className="search-inline"><SearchBox id="search-page" /></div>
          <h1>{q ? `ผลการค้นหา “${q}”` : "บทเรียนทั้งหมด"}</h1>
          <p className="lead">{found.length} บทเรียน{english.length > 0 && ` และสื่อภาษาอังกฤษ ${english.length} รายการ`}</p>
        </div>
      </header>
      <div className="wrap page-body">
        <nav className="chips" aria-label="กรองบทเรียน">
          {FILTERS.map((f) => <Link key={f.key} href={href(f.key)} aria-current={filter === f.key ? "true" : undefined}>{f.label}</Link>)}
        </nav>
        {found.length > 0 && <ul className="rows rows-2">{found.map((l) => <LessonRow key={l.id} l={l} prog={prog} level={user.level} />)}</ul>}
        {english.length > 0 && (
          <section>
            <h2>สื่อภาษาอังกฤษ</h2>
            <ul className="rows rows-2">{english.map((e) => <EnglishRow key={e.key} e={e} />)}</ul>
          </section>
        )}
        {!found.length && !english.length && (
          <section className="empty">
            <h2>ไม่พบรายการที่ตรงกัน</h2>
            <p>ลองใช้คำที่สั้นลง หรือล้างตัวกรอง</p>
            <Link className="btn btn-primary" href="/search">ดูบทเรียนทั้งหมด</Link>
          </section>
        )}
      </div>
    </>
  );
}

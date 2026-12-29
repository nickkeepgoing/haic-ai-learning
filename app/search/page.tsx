import type { Metadata } from "next";
import Link from "next/link";
import { requirePageUser } from "@/lib/page";
import { getProgress } from "@/lib/store";
import { fmtMins, parseVideo, searchLessons, statusOf, STATUS_LABEL, thumbUrl } from "@/lib/content";
import { SearchBox } from "@/components/SearchBox";
import { Thumb } from "@/components/Thumb";
import { IconSearch } from "@/components/Icons";

export const metadata: Metadata = { title: "ค้นหาบทเรียน" };
export const dynamic = "force-dynamic";

const FILTERS = [
  { key: "", label: "ทั้งหมด" },
  { key: "th", label: "คลิปภาษาไทย" },
  { key: "en", label: "คลิปภาษาอังกฤษ" },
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
  const href = (key: string) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (key) p.set("filter", key);
    return `/search${p.size ? `?${p}` : ""}`;
  };

  return (
    <>
      <div className="search-inline"><SearchBox id="search-page" /></div>
      <div className="page-head">
        <h1>{q ? `ผลการค้นหา “${q}”` : "บทเรียนทั้งหมด"}</h1>
        <p>{found.length} บทเรียน</p>
      </div>
      <nav className="chips" aria-label="กรองบทเรียน">
        {FILTERS.map((f) => <Link key={f.key} href={href(f.key)} aria-current={filter === f.key ? "true" : undefined}>{f.label}</Link>)}
      </nav>
      {found.length ? (
        <ul className="results">
          {found.map((l) => {
            const s = statusOf(prog[l.id]);
            return (
              <li key={l.id}>
                <Link href={`/lessons/${l.id}`} className="result">
                  <Thumb src={thumbUrl(l)} label={l.name} practice={!parseVideo(l)} time={fmtMins(l.mins)} />
                  <div>
                    <h2>{l.name}</h2>
                    <p className="muted">{l.by} · {l.course.name}</p>
                    <p className="result-title">{l.title}</p>
                    {s !== "new" && <span className={`badge badge-${s}`}>{STATUS_LABEL[s]}</span>}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <section className="state">
          <IconSearch />
          <h2>ไม่พบบทเรียนที่ตรงกัน</h2>
          <p>ลองใช้คำที่สั้นลง หรือล้างตัวกรอง</p>
          <Link className="btn" href="/search">ดูบทเรียนทั้งหมด</Link>
        </section>
      )}
    </>
  );
}

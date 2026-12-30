import type { Metadata } from "next";
import Link from "next/link";
import { TOPICS } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { ENGLISH, lessonsOf } from "@/lib/content";
import { EnglishCard } from "@/components/LessonCard";

export const metadata: Metadata = { title: "คอร์สอังกฤษ" };
export const dynamic = "force-dynamic";

const FILTERS = [
  { key: "", label: "ทั้งหมด" },
  { key: "youtube", label: "YouTube" },
  { key: "coursera", label: "Coursera" },
];

export default async function EnglishPage({ searchParams }: { searchParams: Promise<{ type?: string | string[] }> }) {
  const { type } = await searchParams;
  await requirePageUser();
  const filter = FILTERS.find((f) => f.key === type)?.key ?? "";
  const items = ENGLISH.filter((e) => !filter || e.kind === filter);
  // กรองอยู่: แสดงเฉพาะหัวข้อที่มีรายการ
  const topics = TOPICS.map((t) => ({ ...t, items: items.filter((e) => e.topic === t.id) })).filter((t) => !filter || t.items.length);

  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <h1>คอร์สอังกฤษ</h1>
          <p className="lead">คลิปและคอร์สภาษาอังกฤษ {ENGLISH.length} รายการ จัดตามหัวข้อเดียวกับ<span className="nb">บทเรียน</span>ไทย</p>
          <nav className="chips" aria-label="กรองประเภท">
            {FILTERS.map((f) => (
              <Link key={f.key} href={f.key ? `/english?type=${f.key}` : "/english"} scroll={false} aria-current={filter === f.key ? "true" : undefined}>
                {f.label} {f.key ? ENGLISH.filter((e) => e.kind === f.key).length : ENGLISH.length}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <div className="wrap page-body">
        {(!filter || filter === "coursera") && <p className="sub">Coursera: บางคอร์สอาจมีค่าใช้จ่าย ตรวจเงื่อนไขก่อนสมัคร</p>}
        {topics.map((t) => (
          <section key={t.id} className="en-topic" aria-labelledby={`en-${t.id}`}>
            <h2 id={`en-${t.id}`}><span className={`topic-num t-${t.id}`} aria-hidden="true" /> {t.name}</h2>
            {t.items.length ? <ul className="cards">{t.items.map((e) => <EnglishCard key={e.key} e={e} />)}</ul>
              : <p className="sub">หัวข้อนี้ไม่มีคลิป เป็นการลงมือทำโจทย์เก่า <Link href={`/lessons/${lessonsOf(t.id)[0].id}`}>ไปที่บทซ้อมแข่ง</Link></p>}
          </section>
        ))}
      </div>
    </>
  );
}

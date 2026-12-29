import type { Metadata } from "next";
import Link from "next/link";
import { TOPICS } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { ENGLISH, lessonsOf } from "@/lib/content";
import { EnglishRow } from "@/components/EnglishRow";
import { TopicArt } from "@/components/TopicArt";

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
  const topics = TOPICS.map((t, i) => ({ ...t, no: i + 1, items: items.filter((e) => e.topic === t.id) })).filter((t) => !filter || t.items.length);

  return (
    <>
      <header className="page-hero violet">
        <div className="wrap">
          <h1>คอร์สอังกฤษ</h1>
          <p className="lead">คลิปและคอร์สภาษาอังกฤษ {ENGLISH.length} รายการ จัดตามหัวข้อเดียวกับบทเรียนไทย</p>
          <nav className="chips" aria-label="กรองประเภท">
            {FILTERS.map((f) => (
              <Link key={f.key} href={f.key ? `/english?type=${f.key}` : "/english"} scroll={false} aria-current={filter === f.key ? "true" : undefined}>
                {f.label} {f.key ? ENGLISH.filter((e) => e.kind === f.key).length : ENGLISH.length}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {topics.map((t, i) => {
        const clips = t.items.filter((e) => e.kind === "youtube");
        const courses = t.items.filter((e) => e.kind === "coursera");
        return (
          <section key={t.id} className={`topic${i % 2 ? " tint" : ""}`}>
            <div className="wrap topic-in">
              <div className="topic-head">
                <h2><span className="topic-num">{t.no}</span> {t.name}</h2>
                <TopicArt id={t.id} />
              </div>
              <div>
                {clips.length > 0 && <><h3>คลิป YouTube</h3><ul className="rows">{clips.map((e) => <EnglishRow key={e.key} e={e} />)}</ul></>}
                {courses.length > 0 && (
                  <>
                    <h3>Coursera</h3>
                    <p className="sub">บางคอร์สอาจมีค่าใช้จ่าย ตรวจเงื่อนไขก่อนสมัคร</p>
                    <ul className="rows">{courses.map((e) => <EnglishRow key={e.key} e={e} />)}</ul>
                  </>
                )}
                {!t.items.length && <p className="lead">หัวข้อนี้ไม่มีคลิป เป็นการลงมือทำโจทย์เก่า <Link href={`/lessons/${lessonsOf(t.id)[0].id}`}>ไปที่บทซ้อมแข่ง</Link></p>}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}

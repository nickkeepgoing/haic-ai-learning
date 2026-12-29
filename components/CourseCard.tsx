import Link from "next/link";
import type { Course } from "@/data/courses";
import { parseVideo, percent, thumbUrl, type ProgressMap } from "@/lib/content";
import { Thumb } from "@/components/Thumb";

/** การ์ดคอร์ส: ภาพปก ชื่อ จำนวนบท และ % ที่เรียนแล้ว */
export function CourseCard({ c, prog, showSummary }: { c: Course; prog: ProgressMap; showSummary?: boolean }) {
  const p = percent(prog, c.lessons);
  return (
    <Link href={`/courses/${c.id}`} className="course-card">
      <Thumb src={thumbUrl(c.lessons[0])} label={c.name} practice={!parseVideo(c.lessons[0])} />
      <div className="course-body">
        <h3>{c.name}</h3>
        <p className="course-sub">{c.lessons.length} บทเรียน · {c.dates}</p>
        {showSummary && <p className="course-summary">{c.summary}</p>}
        <div className="course-prog">
          <div className={`bar${p === 100 ? " is-done" : ""}`} aria-hidden="true"><span style={{ width: `${p}%` }} /></div>
          <span>{p}%<span className="visually-hidden"> เรียนแล้ว</span></span>
        </div>
      </div>
    </Link>
  );
}

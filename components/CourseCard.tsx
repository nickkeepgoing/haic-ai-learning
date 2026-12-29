import Link from "next/link";
import { COURSES, type Course } from "@/data/courses";
import { percent, type ProgressMap } from "@/lib/content";
import { CourseArt } from "@/components/CourseArt";

/** การ์ดคอร์ส: ภาพปก ชื่อ จำนวนบท และ % ที่เรียนแล้ว */
export function CourseCard({ c, prog, showSummary }: { c: Course; prog: ProgressMap; showSummary?: boolean }) {
  const p = percent(prog, c.lessons);
  return (
    <Link href={`/courses/${c.id}`} className="course-card" data-course={c.id}>
      <span className="cover">
        <span className="cover-no">คอร์สที่ {COURSES.indexOf(c) + 1}</span>
        <CourseArt id={c.id} />
      </span>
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

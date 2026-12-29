import { COURSES } from "@/data/courses";
import { statusOf, type ProgressMap } from "@/lib/content";

/** ความคืบหน้ารวม: 1 ช่อง = 1 บท แบ่งกลุ่มตามคอร์ส (เขียว = เรียนจบ, สีคอร์ส = กำลังเรียน) */
export function LessonStrip({ prog, pct }: { prog: ProgressMap; pct: number }) {
  return (
    <div className="strip" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="ความคืบหน้ารวม">
      {COURSES.map((c) => (
        <span key={c.id} className="strip-group" data-course={c.id} style={{ flexGrow: c.lessons.length }}>
          {c.lessons.map((l) => <i key={l.id} className={`is-${statusOf(prog[l.id])}`} />)}
        </span>
      ))}
    </div>
  );
}

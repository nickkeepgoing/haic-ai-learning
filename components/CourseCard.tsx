import Link from "next/link";
import type { Course } from "@/data/courses";
import { courseBy, doneCount, parseVideo, percent, thumbUrl, type ProgressMap } from "@/lib/content";
import { Thumb } from "@/components/Thumb";

/** คอร์ส 1 รายการ: การ์ด (หน้าแรก) หรือแถวยาวพร้อมคำอธิบาย (หน้าคอร์สทั้งหมด) */
export function CourseCard({ c, prog, row }: { c: Course; prog: ProgressMap; row?: boolean }) {
  const p = percent(prog, c.lessons);
  const progress = p > 0
    ? <div className="prog"><div className={`bar${p === 100 ? " is-done" : ""}`} aria-hidden="true"><span style={{ width: `${p}%` }} /></div><span>เรียนจบ {doneCount(prog, c.lessons)}/{c.lessons.length} บท</span></div>
    : <p className="muted">ยังไม่เริ่ม</p>;
  return (
    <Link href={`/courses/${c.id}`} className={row ? "course-row" : "card"}>
      <Thumb src={thumbUrl(c.lessons[0])} label={c.name} practice={!parseVideo(c.lessons[0])} />
      <div className="card-body">
        <h3>{c.name}</h3>
        {row && <p>{c.summary}</p>}
        <p className="muted clamp">{courseBy(c)}</p>
        <p className="muted">{c.lessons.length} บทเรียน · {c.dates}</p>
        {!row && progress}
      </div>
      {row && <div className="row-side">{progress}</div>}
    </Link>
  );
}

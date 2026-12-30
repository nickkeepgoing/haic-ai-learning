import Link from "next/link";
import type { Course } from "@/data/courses";
import { doneCount, topicsOf, type ProgressMap } from "@/lib/content";
import { Progress } from "@/components/Progress";
import { TopicArt } from "@/components/TopicArt";

/** ปกคอร์ส = ปกจุดของหัวข้อในคอร์สนั้น */
export function CourseArt({ c }: { c: Course }) {
  return <span className="course-art">{topicsOf(c).map((t) => <TopicArt key={t.id} id={t.id} whole />)}</span>;
}

/** การ์ดคอร์ส 1 ช่วงในตารางเวลา */
export function CourseCard({ c, no, prog }: { c: Course; no: number; prog: ProgressMap }) {
  return (
    <li>
      <Link href={`/courses/${c.id}`} className="card">
        <CourseArt c={c} />
        <span className="card-body">
          <b className="card-name">{no}. {c.name}</b>
          <span className="card-by">{c.dates} · {c.lessons.length} บท</span>
          <span className="card-text">{c.summary}</span>
          <Progress done={doneCount(prog, c.lessons)} total={c.lessons.length} />
        </span>
      </Link>
    </li>
  );
}

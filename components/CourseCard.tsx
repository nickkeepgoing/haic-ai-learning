import Link from "next/link";
import type { Course } from "@/data/courses";
import { doneCount, topicsOf, type ProgressMap, glue } from "@/lib/content";
import { CodeWindow } from "@/components/CodeWindow";
import { Progress } from "@/components/Progress";

/** การ์ดคอร์ส 1 ช่วงในตารางเวลา */
export function CourseCard({ c, no, prog }: { c: Course; no: number; prog: ProgressMap }) {
  return (
    <li>
      <Link href={`/courses/${c.id}`} className="card">
        <CodeWindow topic={topicsOf(c)[0].id} />
        <span className="card-body">
          <b className="card-name">{no}. {c.name}</b>
          <span className="card-by">{c.dates} · {c.lessons.length} บท</span>
          <span className="card-text">{glue(c.summary)}</span>
          <Progress done={doneCount(prog, c.lessons)} total={c.lessons.length} />
        </span>
      </Link>
    </li>
  );
}

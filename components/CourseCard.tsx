import Link from "next/link";
import type { Course } from "@/data/courses";
import { ALL_LESSONS, topicsOf, type ProgressMap } from "@/lib/content";
import { Dots } from "@/components/Dots";
import { TopicArt } from "@/components/TopicArt";

/** ปกคอร์ส = ปกจุดของหัวข้อในคอร์สนั้น */
export function CourseArt({ c }: { c: Course }) {
  return <span className="course-art">{topicsOf(c).map((t) => <TopicArt key={t.id} id={t.id} whole />)}</span>;
}

/** คอร์ส 1 ช่วงในตารางเวลา */
export function CourseCard({ c, prog }: { c: Course; prog: ProgressMap }) {
  return (
    <Link href={`/courses/${c.id}`} className="course">
      <CourseArt c={c} />
      <span className="course-text">
        <span className="course-dates">{c.dates}</span>
        <h2>{c.name}</h2>
        <span className="lead">{c.summary}</span>
        <Dots lessons={ALL_LESSONS.filter((l) => l.course.id === c.id)} prog={prog} />
      </span>
    </Link>
  );
}

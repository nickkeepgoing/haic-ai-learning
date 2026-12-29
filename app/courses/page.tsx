import type { Metadata } from "next";
import { COURSES } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { getProgress } from "@/lib/store";
import { ALL_LESSONS, doneCount } from "@/lib/content";
import { CourseCard } from "@/components/CourseCard";

export const metadata: Metadata = { title: "คอร์สทั้งหมด" };
export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const user = await requirePageUser();
  const prog = await getProgress(user.id);
  return (
    <>
      <div className="page-head">
        <h1>คอร์สทั้งหมด</h1>
        <p>{COURSES.length} คอร์ส {ALL_LESSONS.length} บทเรียน เรียงตามลำดับที่ควรเรียน · เรียนจบแล้ว {doneCount(prog)} บท</p>
      </div>
      <ul className="course-rows">
        {COURSES.map((c) => <li key={c.id}><CourseCard c={c} prog={prog} row /></li>)}
      </ul>
    </>
  );
}

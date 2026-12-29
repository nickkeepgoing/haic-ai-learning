import type { Metadata } from "next";
import { COURSES } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { getProgress } from "@/lib/store";
import { ALL_LESSONS } from "@/lib/content";
import { CourseCard } from "@/components/CourseCard";

export const metadata: Metadata = { title: "คอร์สทั้งหมด" };
export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const user = await requirePageUser();
  const prog = await getProgress(user.id);
  return (
    <>
      <header className="page-hero violet">
        <div className="wrap">
          <h1>ตารางเรียน</h1>
          <p className="lead">{COURSES.length} คอร์ส {ALL_LESSONS.length} บท เรียงตามช่วงเวลาจนถึงวันคัดเลือก</p>
        </div>
      </header>
      <ol className="courses">
        {COURSES.map((c, i) => <li key={c.id} className={i % 2 ? "tint" : undefined}><div className="wrap"><CourseCard c={c} prog={prog} /></div></li>)}
      </ol>
    </>
  );
}

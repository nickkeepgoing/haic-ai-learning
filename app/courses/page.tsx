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
      <header className="page-hero">
        <div className="wrap">
          <h1>คอร์สทั้งหมด</h1>
          <p className="lead">{COURSES.length} คอร์ส {ALL_LESSONS.length} บท เรียงตามช่วงเวลาจนถึงวันคัดเลือก</p>
        </div>
      </header>
      <div className="wrap page-body"><ol className="cards cards-4">{COURSES.map((c, i) => <CourseCard key={c.id} c={c} no={i + 1} prog={prog} />)}</ol></div>
    </>
  );
}

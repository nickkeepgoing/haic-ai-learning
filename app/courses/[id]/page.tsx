import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requirePageUser } from "@/lib/page";
import { getProgress } from "@/lib/store";
import { ALL_LESSONS, courseBy, doneCount, getCourse, isSkippable, statusOf, topicNo, topicsOf } from "@/lib/content";
import { CourseArt } from "@/components/CourseCard";
import { Dots } from "@/components/Dots";
import { LessonRow } from "@/components/LessonRow";
import { IconChevronRight, IconPlay } from "@/components/Icons";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  return { title: getCourse((await params).id)?.name ?? "ไม่พบคอร์ส" };
}

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const course = getCourse((await params).id);
  if (!course) notFound();
  const user = await requirePageUser();
  const prog = await getProgress(user.id);
  const lessons = ALL_LESSONS.filter((l) => l.course.id === course.id);
  const done = doneCount(prog, lessons);
  const next = lessons.find((l) => statusOf(prog[l.id]) !== "done" && !isSkippable(l, user.level, prog[l.id]))
    ?? lessons.find((l) => statusOf(prog[l.id]) !== "done") ?? lessons[0];
  const started = lessons.some((l) => statusOf(prog[l.id]) !== "new");
  const all = done === lessons.length;

  return (
    <>
      <header className="page-hero course-hero violet">
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="ตำแหน่งหน้า">
              <Link href="/courses">คอร์ส</Link>
              <IconChevronRight />
              <span aria-current="page">{course.dates}</span>
            </nav>
            <h1>{course.name}</h1>
            <p className="lead">{course.summary}</p>
            <div className="course-go">
              <Link className="btn btn-primary btn-xl" href={`/lessons/${next.id}`}><IconPlay /> {all ? "ทบทวนอีกครั้ง" : started ? "เรียนต่อ" : "เริ่มเรียน"}</Link>
              <span><Dots lessons={lessons} prog={prog} now={all ? undefined : next.id} /><small>เรียนจบ {done} จาก {lessons.length} บท</small></span>
            </div>
          </div>
          <CourseArt c={course} />
        </div>
      </header>
      {topicsOf(course).map((t, i) => (
        <section key={t.id} className={`course-topic${i % 2 ? " tint" : ""}`}>
          <div className="wrap">
            <h2><span className="topic-num">{topicNo(t.id)}</span> {t.name}</h2>
            <p className="lead">{t.can}</p>
            <ol className="rows">
              {lessons.filter((l) => l.topic === t.id).map((l) => <LessonRow key={l.id} l={l} prog={prog} level={user.level} now={!all && l.id === next.id} todo />)}
            </ol>
          </div>
        </section>
      ))}
      <p className="wrap credits">ผู้สอนในคลิป: {courseBy(course)}</p>
    </>
  );
}

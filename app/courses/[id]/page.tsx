import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { COURSES } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { getProgress } from "@/lib/store";
import { fmtDateTime, getCourse, isSkippable, parseVideo, percent, statusOf, STATUS_LABEL, thumbUrl } from "@/lib/content";
import { CourseArt } from "@/components/CourseArt";
import { Thumb } from "@/components/Thumb";
import { IconCalendar, IconCheck, IconChevronRight } from "@/components/Icons";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  return { title: getCourse((await params).id)?.name ?? "ไม่พบคอร์ส" };
}

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const course = getCourse((await params).id);
  if (!course) notFound();
  const user = await requirePageUser();
  const prog = await getProgress(user.id);
  const pct = percent(prog, course.lessons);
  const done = course.lessons.filter((l) => statusOf(prog[l.id]) === "done").length;
  const idx = COURSES.findIndex((c) => c.id === course.id);

  return (
    <>
      <nav className="crumbs" aria-label="ตำแหน่งหน้า">
        <Link href="/courses">คอร์ส</Link>
        <IconChevronRight />
        <span aria-current="page">{course.name}</span>
      </nav>
      <header className="hero course-head" data-course={course.id}>
        <CourseArt id={course.id} className="hero-art" />
        <p className="eyebrow">คอร์สที่ {idx + 1} จาก {COURSES.length}</p>
        <h1>{course.name}</h1>
        <p className="course-desc">{course.summary}</p>
        <p className="course-dates"><IconCalendar /> ช่วงเรียน {course.dates}</p>
        <div className="course-progress">
          <span>เรียนจบ {done} จาก {course.lessons.length} บท ({pct}%)</span>
          <div className={`bar${pct === 100 ? " is-done" : ""}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="ความคืบหน้าคอร์สนี้"><span style={{ width: `${pct}%` }} /></div>
        </div>
      </header>

      <h2 className="list-title">บทเรียน</h2>
      <ol className="lesson-list">
        {course.lessons.map((l, i) => {
          const p = prog[l.id];
          const s = statusOf(p);
          const v = parseVideo(l);
          return (
            <li key={l.id}>
              <Link href={`/lessons/${l.id}`} className="lesson-row" data-course={course.id}>
                <Thumb src={thumbUrl(l)} label={l.name} practice={!v} />
                <span className="lesson-row-body">
                  <small>บทที่ {i + 1} · {v ? `คลิปภาษา${l.lang}` : "บทฝึก"}</small>
                  <b>{l.name}</b>
                  <span className="lesson-row-meta">
                    <span className={`badge${s === "done" ? " badge-done" : s === "started" ? " badge-started" : ""}`}>
                      {s === "done" && <IconCheck />}
                      {STATUS_LABEL[s]}
                    </span>
                    {isSkippable(l, user.level, p) && <span className="badge badge-skip">ข้ามได้</span>}
                    {s === "done" && <span className="when">จบเมื่อ {fmtDateTime(p?.doneAt)}</span>}
                    {s === "started" && <span className="when">เริ่มเมื่อ {fmtDateTime(p?.startedAt)}</span>}
                  </span>
                </span>
                <IconChevronRight className="row-arrow" />
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}

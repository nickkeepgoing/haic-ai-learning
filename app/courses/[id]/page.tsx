import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requirePageUser } from "@/lib/page";
import { getProgress } from "@/lib/store";
import { courseBy, doneCount, fmtDateTime, fmtMins, getCourse, isSkippable, parseVideo, percent, statusOf, STATUS_LABEL, thumbUrl } from "@/lib/content";
import { Thumb } from "@/components/Thumb";
import { IconCheck, IconChevronRight } from "@/components/Icons";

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
  const done = doneCount(prog, course.lessons);
  const next = course.lessons.find((l) => statusOf(prog[l.id]) !== "done" && !isSkippable(l, user.level, prog[l.id]))
    ?? course.lessons.find((l) => statusOf(prog[l.id]) !== "done") ?? course.lessons[0];
  const started = course.lessons.some((l) => statusOf(prog[l.id]) !== "new");
  const langs = [...new Set(course.lessons.filter((l) => parseVideo(l)).map((l) => l.lang))].join(", ");

  return (
    <div className="course-page">
      <header className="course-band">
        <nav className="crumbs" aria-label="ตำแหน่งหน้า">
          <Link href="/courses">คอร์ส</Link>
          <IconChevronRight />
          <span aria-current="page">{course.name}</span>
        </nav>
        <h1>{course.name}</h1>
        <p className="course-desc">{course.summary}</p>
        <p>ผู้สอนในคลิป: {courseBy(course)}</p>
      </header>

      <aside className="buy" aria-label="เริ่มเรียนคอร์สนี้">
        <Thumb src={thumbUrl(course.lessons[0])} label={course.name} practice={!parseVideo(course.lessons[0])} eager />
        <div className="buy-body">
          <div className="prog">
            <div className={`bar${pct === 100 ? " is-done" : ""}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="ความคืบหน้าคอร์สนี้"><span style={{ width: `${pct}%` }} /></div>
            <span>เรียนจบ {done} จาก {course.lessons.length} บท</span>
          </div>
          <Link className="btn btn-primary btn-lg btn-block" href={`/lessons/${next.id}`}>{pct === 100 ? "ทบทวนอีกครั้ง" : started ? "เรียนต่อ" : "เริ่มเรียน"}</Link>
          <dl className="spec">
            <div><dt>ช่วงเรียน</dt><dd>{course.dates}</dd></div>
            <div><dt>จำนวน</dt><dd>{course.lessons.length} บทเรียน</dd></div>
            {langs && <div><dt>ภาษา</dt><dd>{langs}</dd></div>}
          </dl>
        </div>
      </aside>

      <div className="course-main">
        <section className="learn">
          <h2>สิ่งที่จะได้ลงมือทำ</h2>
          <ul>{course.lessons.map((l) => <li key={l.id}><IconCheck />{l.todo}</li>)}</ul>
        </section>
        <h2 className="list-title">เนื้อหาในคอร์ส</h2>
        <ol className="curriculum">
          {course.lessons.map((l, i) => {
            const p = prog[l.id];
            const s = statusOf(p);
            return (
              <li key={l.id}>
                <Link href={`/lessons/${l.id}`}>
                  <span className={`st-icon is-${s}`} aria-hidden="true">{s === "done" ? <IconCheck /> : i + 1}</span>
                  <span className="cur-body">
                    <b>{l.name}</b>
                    <small>{l.by} · {l.lang}{isSkippable(l, user.level, p) && " · ข้ามได้"}</small>
                  </span>
                  <span className="cur-side">
                    <span>{fmtMins(l.mins) ?? "เพลย์ลิสต์"}</span>
                    {s !== "new" && <small>{s === "done" ? `จบเมื่อ ${fmtDateTime(p?.doneAt)}` : STATUS_LABEL[s]}</small>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

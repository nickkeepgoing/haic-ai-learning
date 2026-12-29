import Link from "next/link";
import { COURSES, EXAM_DATE, LEVELS } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { getProgress } from "@/lib/store";
import { continueLesson, daysLeft, doneCount, fmtDate, ALL_LESSONS, parseVideo, percent, statusOf, STATUS_LABEL, thumbUrl } from "@/lib/content";
import { Thumb } from "@/components/Thumb";
import { ImportBanner } from "@/components/ImportBanner";
import { IconPlay } from "@/components/Icons";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await requirePageUser();
  const prog = await getProgress(user.id);
  const next = continueLesson(prog, user.level, user.lastLesson);
  const done = doneCount(prog);
  const pct = percent(prog);
  const days = daysLeft();
  const st = next ? statusOf(prog[next.id]) : "done";
  const fresh = !Object.keys(prog).length;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>สวัสดี {user.nick}</h1>
          <p>{fresh ? "เริ่มจากบทที่แนะนำตามพื้นฐานของคุณได้เลย" : "เรียนต่อจากที่ค้างไว้ได้เลย"}</p>
        </div>
        <p className="countdown">
          {days > 0 ? <>เหลืออีก <b>{days}</b> วัน ถึงวันคัดเลือก {fmtDate(EXAM_DATE + 1)}</> : <b>ถึงวันคัดเลือกแล้ว</b>}
        </p>
      </div>

      <ImportBanner userId={user.id} />

      {next ? (
        <section className="resume" aria-labelledby="resume-title">
          <Link href={`/lessons/${next.id}`} tabIndex={-1} aria-hidden="true">
            <Thumb src={thumbUrl(next)} label={next.name} practice={!parseVideo(next)} play eager />
          </Link>
          <div className="resume-body">
            <p className="eyebrow">{st === "new" ? (fresh ? "บทที่แนะนำให้เริ่ม" : "บทถัดไป") : "เรียนค้างไว้"}</p>
            <h2 id="resume-title">{next.name}</h2>
            <div className="resume-meta">
              <span className="badge">{next.course.name}</span>
              <span className="badge">บทที่ {next.indexInCourse + 1} จาก {next.course.lessons.length}</span>
              {st === "started" && <span className="badge badge-started">{STATUS_LABEL.started}</span>}
            </div>
            <p className="clip">{next.title}</p>
            <Link href={`/lessons/${next.id}`} className="btn btn-primary btn-lg">
              <IconPlay /> {st === "new" ? "เริ่มเรียน" : "เรียนต่อ"}
            </Link>
          </div>
        </section>
      ) : (
        <section className="state">
          <h2>เรียนครบทั้ง 15 บทแล้ว</h2>
          <p>กลับไปซ้อมโจทย์เก่าอีกรอบ หรือทบทวนบทที่ยังไม่มั่นใจได้</p>
          <Link className="btn btn-primary" href="/lessons/mock">ไปที่บทฝึก</Link>
        </section>
      )}

      <section className="overall" aria-label="ความคืบหน้ารวม">
        <p className="overall-n">เรียนจบ {done} จาก {ALL_LESSONS.length} บท ({pct}%)</p>
        <p>พื้นฐาน: {LEVELS[user.level].label} · <Link href="/me">เปลี่ยน</Link></p>
        <div className={`bar${pct === 100 ? " is-done" : ""}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="ความคืบหน้ารวม">
          <span style={{ width: `${pct}%` }} />
        </div>
      </section>

      <div className="section-title"><h2>คอร์สทั้งหมด</h2></div>
      <ul className="course-grid">
        {COURSES.map((c) => {
          const p = percent(prog, c.lessons);
          return (
            <li key={c.id}>
              <Link href={`/courses/${c.id}`} className="course-card">
                <Thumb src={thumbUrl(c.lessons[0])} label={c.name} practice={!parseVideo(c.lessons[0])} />
                <div className="course-body">
                  <h3>{c.name}</h3>
                  <p className="course-sub">{c.lessons.length} บทเรียน · {c.dates}</p>
                  <div className="course-prog">
                    <div className={`bar${p === 100 ? " is-done" : ""}`} aria-hidden="true"><span style={{ width: `${p}%` }} /></div>
                    <span>{p}%<span className="visually-hidden"> เรียนแล้ว</span></span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

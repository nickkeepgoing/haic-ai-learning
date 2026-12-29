import Link from "next/link";
import { COURSES, EXAM_DATE } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { getProgress } from "@/lib/store";
import { continueLesson, daysLeft, doneCount, fmtDate, fmtMins, ALL_LESSONS, parseVideo, percent, statusOf, thumbUrl } from "@/lib/content";
import { Thumb } from "@/components/Thumb";
import { ImportBanner } from "@/components/ImportBanner";
import { CourseCard } from "@/components/CourseCard";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await requirePageUser();
  const prog = await getProgress(user.id);
  const next = continueLesson(prog, user.level, user.lastLesson);
  const done = doneCount(prog);
  const days = daysLeft();
  const fresh = !Object.keys(prog).length;
  const upcoming = next ? ALL_LESSONS.filter((l) => l.n > next.n && statusOf(prog[l.id]) !== "done").slice(0, 4) : [];
  const coursePct = next ? percent(prog, next.course.lessons) : 0;

  return (
    <>
      <header className="welcome">
        <h1>สวัสดี {user.nick}</h1>
        <dl className="facts">
          <div><dt>เรียนจบแล้ว</dt><dd>{done}/{ALL_LESSONS.length} บท</dd></div>
          <div><dt>วันคัดเลือก {fmtDate(EXAM_DATE + 1)}</dt><dd>{days > 0 ? `อีก ${days} วัน` : "ถึงกำหนดแล้ว"}</dd></div>
        </dl>
      </header>

      <ImportBanner userId={user.id} />

      {next ? (
        <section>
          <h2 className="list-title">{fresh ? "เริ่มเรียนบทแรก" : "เรียนต่อ"}</h2>
          <div className="resume">
            <Link href={`/lessons/${next.id}`} tabIndex={-1} aria-hidden="true" className="resume-cover">
              <Thumb src={thumbUrl(next)} label={next.name} practice={!parseVideo(next)} time={fmtMins(next.mins)} play eager />
            </Link>
            <div className="resume-body">
              <p className="muted"><Link href={`/courses/${next.course.id}`}>{next.course.name}</Link> · บทที่ {next.indexInCourse + 1} จาก {next.course.lessons.length}</p>
              <h3><Link href={`/lessons/${next.id}`}>{next.name}</Link></h3>
              <p>{next.title}</p>
              <p className="muted">{next.by}</p>
              <div className="resume-foot">
                <Link href={`/lessons/${next.id}`} className="btn btn-primary">{fresh ? "เริ่มเรียน" : "เรียนต่อ"}</Link>
                <div className="prog"><div className="bar" aria-hidden="true"><span style={{ width: `${coursePct}%` }} /></div><span>คอร์สนี้เรียนแล้ว {coursePct}%</span></div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="state">
          <h2>เรียนครบทั้ง {ALL_LESSONS.length} บทแล้ว</h2>
          <p>กลับไปซ้อมโจทย์เก่าอีกรอบ หรือทบทวนบทที่ยังไม่มั่นใจได้</p>
          <Link className="btn btn-primary" href="/lessons/mock">ไปที่บทฝึก</Link>
        </section>
      )}

      {upcoming.length > 0 && (
        <section>
          <div className="section-title"><h2>บทถัดไป</h2><Link href="/search">ดูบทเรียนทั้งหมด</Link></div>
          <ul className="card-grid">
            {upcoming.map((l) => (
              <li key={l.id}>
                <Link href={`/lessons/${l.id}`} className="card">
                  <Thumb src={thumbUrl(l)} label={l.name} practice={!parseVideo(l)} time={fmtMins(l.mins)} />
                  <h3>{l.name}</h3>
                  <p className="muted">{l.by}</p>
                  <p className="muted">{l.course.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <div className="section-title"><h2>คอร์สทั้งหมด</h2><Link href="/courses">ดูรายละเอียดทุกคอร์ส</Link></div>
        <ul className="card-grid">
          {COURSES.map((c) => <li key={c.id}><CourseCard c={c} prog={prog} /></li>)}
        </ul>
      </section>
    </>
  );
}

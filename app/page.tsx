import Link from "next/link";
import { COURSES, LEVELS } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { getProgress } from "@/lib/store";
import { continueLesson, daysLeft, doneCount, ALL_LESSONS, parseVideo, percent, statusOf, thumbUrl } from "@/lib/content";
import { Thumb } from "@/components/Thumb";
import { ImportBanner } from "@/components/ImportBanner";
import { CourseCard } from "@/components/CourseCard";
import { RouteMap } from "@/components/RouteMap";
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
      <section className="hero home-hero">
        <div className="hero-top">
          <div className="hero-text">
            <h1>สวัสดี {user.nick}</h1>
            <p className="hero-lead">เรียนจบ {done} จาก {ALL_LESSONS.length} บท ({pct}%)</p>
            <p>พื้นฐาน: {LEVELS[user.level].label} · <Link className="tap" href="/me">เปลี่ยน</Link></p>
          </div>
          <p className="sun">
            {days > 0 ? <><span>เหลืออีก</span><b>{days}</b><span>วัน ถึงวันคัดเลือก</span></> : <span>ถึงวัน<br />คัดเลือกแล้ว</span>}
          </p>
        </div>
        <RouteMap prog={prog} current={next?.id} />
      </section>

      {next ? (
        <section className="resume" data-course={next.course.id} aria-label="เรียนต่อ">
          <Link href={`/lessons/${next.id}`} tabIndex={-1} aria-hidden="true" className="resume-cover">
            <Thumb src={thumbUrl(next)} label={next.name} practice={!parseVideo(next)} play eager />
          </Link>
          <div className="resume-body">
            <p className="eyebrow">{st === "new" ? (fresh ? "บทที่แนะนำให้เริ่ม" : "บทถัดไป") : "เรียนค้างไว้"}</p>
            <h2>{next.name}</h2>
            <p>{next.title}</p>
            <p className="resume-meta">{next.course.name} · บทที่ {next.indexInCourse + 1} จาก {next.course.lessons.length}</p>
            <Link href={`/lessons/${next.id}`} className="btn btn-lg btn-primary">
              <IconPlay /> {fresh ? "เริ่มเรียน" : "เรียนต่อ"}
            </Link>
          </div>
        </section>
      ) : (
        <section className="resume is-finished">
          <div className="resume-body">
            <h2>เรียนครบทั้ง {ALL_LESSONS.length} บทแล้ว</h2>
            <p>กลับไปซ้อมโจทย์เก่าอีกรอบ หรือทบทวนบทที่ยังไม่มั่นใจได้</p>
            <Link className="btn btn-lg btn-primary" href="/lessons/mock">ไปที่บทฝึก</Link>
          </div>
        </section>
      )}

      <ImportBanner userId={user.id} />

      <div className="section-title"><h2>คอร์สทั้งหมด</h2><Link href="/courses">ดูทั้งหมด</Link></div>
      <ul className="course-grid">
        {COURSES.map((c) => (
          <li key={c.id}><CourseCard c={c} prog={prog} /></li>
        ))}
      </ul>
    </>
  );
}

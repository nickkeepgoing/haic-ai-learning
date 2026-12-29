import Link from "next/link";
import { EXAM_DATE, LEVELS, TOPICS } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { avatarUrl } from "@/lib/avatar";
import { getProgress } from "@/lib/store";
import { ALL_LESSONS, continueLesson, daysLeft, doneCount, ENGLISH, fmtDate, lengthLabel, thumbUrl, topicNo } from "@/lib/content";
import { Avatar } from "@/components/Avatar";
import { ImportBanner } from "@/components/ImportBanner";
import { EnglishCard } from "@/components/LessonCard";
import { LessonGrid } from "@/components/LessonGrid";
import { Progress } from "@/components/Progress";
import { Thumb } from "@/components/Thumb";
import { IconPlay } from "@/components/Icons";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await requirePageUser();
  const [prog, avatar] = await Promise.all([getProgress(user.id), avatarUrl(user.id)]);
  const next = continueLesson(prog, user.level, user.lastLesson);
  const days = daysLeft();
  const fresh = !Object.keys(prog).length;
  const hero = next ?? ALL_LESSONS[ALL_LESSONS.length - 1];
  const action = !next ? "ซ้อมอีกรอบ" : fresh ? "เริ่มเรียน" : "เรียนต่อ";
  // คลิปอังกฤษของหัวข้อที่กำลังเรียนมาก่อน
  const english = [...ENGLISH].sort((a, b) => Number(b.topic === hero.topic) - Number(a.topic === hero.topic)).slice(0, 4);

  return (
    <div className="wrap home">
      <header className="welcome">
        <Avatar nick={user.nick} url={avatar} size="lg" />
        <div>
          <h1>สวัสดี {user.nick}</h1>
          <p className="sub">{LEVELS[user.level].label} · <Link href="/me">แก้ไขโปรไฟล์</Link></p>
        </div>
        <p className="countdown">{days > 0 ? <>อีก <b>{days}</b> วันถึงวันคัดเลือก</> : "ถึงวันคัดเลือกแล้ว"}<small>{fmtDate(EXAM_DATE + 1)}</small></p>
      </header>

      <ImportBanner userId={user.id} />

      <section aria-labelledby="next-h">
        <h2 id="next-h">{!next ? "เรียนครบทุกบทแล้ว" : fresh ? "เริ่มเรียนบทแรก" : "เรียนต่อจากเดิม"}</h2>
        <Link href={`/lessons/${hero.id}`} className="resume">
          <Thumb src={thumbUrl(hero)} topic={hero.topic} time={lengthLabel(hero)} play eager big />
          <span className="resume-text">
            <span className="card-by">{TOPICS[topicNo(hero.topic) - 1].name}</span>
            <b>{hero.n}. {hero.name}</b>
            <span className="sub">{hero.title}</span>
            <span className="btn btn-primary btn-lg"><IconPlay /> {action}</span>
            <Progress done={doneCount(prog)} total={ALL_LESSONS.length} />
          </span>
        </Link>
      </section>

      <section aria-labelledby="all-h">
        <h2 id="all-h">บทเรียนทั้งหมด</h2>
        <p className="sub">เรียนตามลำดับเลข 1 ถึง {ALL_LESSONS.length} หรือเลือกเฉพาะหัวข้อที่สนใจ</p>
        <LessonGrid prog={prog} level={user.level} now={next?.id} />
      </section>

      <section aria-labelledby="en-h">
        <div className="head-row"><h2 id="en-h">คอร์สอังกฤษแนะนำ</h2><Link href="/english">ดูทั้งหมด {ENGLISH.length} รายการ</Link></div>
        <ul className="cards">{english.map((e) => <EnglishCard key={e.key} e={e} />)}</ul>
      </section>
    </div>
  );
}

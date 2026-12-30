import Link from "next/link";
import { COURSES, TOPICS } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { avatarUrl } from "@/lib/avatar";
import { getProgress, teamSummary } from "@/lib/store";
import { ALL_LESSONS, continueLesson, ENGLISH, topicNo, glue } from "@/lib/content";
import { CourseCard } from "@/components/CourseCard";
import { HeroStage } from "@/components/HeroStage";
import { ImportBanner } from "@/components/ImportBanner";
import { EnglishCard } from "@/components/LessonCard";
import { LessonGrid } from "@/components/LessonGrid";
import { Logo, TOOLS } from "@/components/Logo";
import { IconPlay } from "@/components/Icons";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await requirePageUser();
  const [prog, team] = await Promise.all([getProgress(user.id), teamSummary(user)]);
  const mates = await Promise.all(team.filter((m) => !m.isMe).map(async (m) => ({ ...m, url: await avatarUrl(m.id) })));
  const next = continueLesson(prog, user.level, user.lastLesson);
  const fresh = !Object.keys(prog).length;
  const hero = next ?? ALL_LESSONS[ALL_LESSONS.length - 1];
  const topic = TOPICS[topicNo(hero.topic) - 1];
  // คลิปอังกฤษของหัวข้อที่กำลังเรียนมาก่อน
  const english = [...ENGLISH].sort((a, b) => Number(b.topic === hero.topic) - Number(a.topic === hero.topic)).slice(0, 4);

  return (
    <div className="wrap home">
      <ImportBanner userId={user.id} />

      <div className="hero">
        <p className="hello">สวัสดี {user.nick} {!next ? `คุณเรียนครบ ${ALL_LESSONS.length} บทแล้ว` : fresh ? "เริ่มจากบทนี้ก่อน" : "บทต่อไปของคุณคือ"}</p>
        <h1>{next ? glue(hero.name) : "พร้อมลงแข่งแล้ว"}</h1>
        <p className="lead">จบหัวข้อ {topic.short} แล้ว คุณจะ{glue(topic.can)}</p>
        <div className="hero-go">
          <Link href={`/lessons/${hero.id}`} className="btn btn-primary btn-xl"><IconPlay /> {!next ? "ซ้อมอีกรอบ" : fresh ? "เริ่มเรียน" : "เรียนต่อ"}</Link>
          <a href="#all-h" className="btn btn-xl">ดูบทเรียนทั้งหมด</a>
        </div>
        <HeroStage hero={hero} prog={prog} mates={mates} />
        <p className="tools"><span>เครื่องมือที่จะได้ใช้</span>{TOOLS.map((t) => <Logo key={t} id={t} label />)}</p>
      </div>

      <section aria-labelledby="plan-h">
        <div className="head">
          <h2 id="plan-h">{COURSES.length} คอร์ส เรียงตามเวลาจนถึงวันคัดเลือก</h2>
        </div>
        <ol className="cards cards-4">{COURSES.map((c, i) => <CourseCard key={c.id} c={c} no={i + 1} prog={prog} />)}</ol>
      </section>

      <section aria-labelledby="all-h">
        <div className="head">
          <h2 id="all-h">บทเรียนทั้งหมด</h2>
          <p className="sub">เรียนตามลำดับเลข 1 ถึง {ALL_LESSONS.length} หรือเลือกเฉพาะหัวข้อที่สนใจ</p>
        </div>
        <LessonGrid prog={prog} level={user.level} now={next?.id} />
      </section>

      <section aria-labelledby="en-h">
        <div className="head-row"><h2 id="en-h">คอร์สอังกฤษแนะนำ</h2><Link href="/english" className="btn">ดูทั้งหมด {ENGLISH.length} รายการ</Link></div>
        <ul className="cards">{english.map((e) => <EnglishCard key={e.key} e={e} />)}</ul>
      </section>
    </div>
  );
}

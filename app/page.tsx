import Link from "next/link";
import { EXAM_DATE, TOPICS } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { getProgress } from "@/lib/store";
import { ALL_LESSONS, continueLesson, daysLeft, doneCount, fmtDate, lengthLabel, lessonsOf, thumbUrl, topicNo } from "@/lib/content";
import { Dots } from "@/components/Dots";
import { ImportBanner } from "@/components/ImportBanner";
import { LessonRow } from "@/components/LessonRow";
import { Thumb } from "@/components/Thumb";
import { TopicArt } from "@/components/TopicArt";
import { TopicBar } from "@/components/TopicBar";
import { IconChevronDown, IconPlay } from "@/components/Icons";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await requirePageUser();
  const prog = await getProgress(user.id);
  const next = continueLesson(prog, user.level, user.lastLesson);
  const days = daysLeft();
  const fresh = !Object.keys(prog).length;
  const isDone = (id: (typeof TOPICS)[number]["id"]) => doneCount(prog, lessonsOf(id)) === lessonsOf(id).length;
  const hero = next ?? ALL_LESSONS[ALL_LESSONS.length - 1];

  return (
    <>
      <section className="hero violet">
        <div className="wrap">
          <div className="hero-main">
            <div>
              <p className="lead">{next ? `${fresh ? "เริ่มบทแรก" : "เรียนต่อ"} ในหัวข้อ ${TOPICS[topicNo(hero.topic) - 1].name}` : `เรียนครบทั้ง ${ALL_LESSONS.length} บทแล้ว`}</p>
              <h1 className={hero.name.length > 14 && next ? "is-long" : undefined}>{next ? hero.name : "พร้อมลงแข่ง"}</h1>
              <p className="lead">{next ? hero.title : "ซ้อมโจทย์เก่าแบบจับเวลาอีกรอบกับทีม"}</p>
              <Link href={`/lessons/${hero.id}`} className="btn btn-primary btn-xl"><IconPlay /> {!next ? "ซ้อมอีกรอบ" : fresh ? "เริ่มเรียน" : "เรียนต่อ"}</Link>
            </div>
            <Link href={`/lessons/${hero.id}`} tabIndex={-1} aria-hidden="true" className="hero-cover">
              <Thumb src={thumbUrl(hero)} topic={hero.topic} time={lengthLabel(hero)} play eager big />
            </Link>
          </div>
          <div className="hero-foot">
            <div>
              <Dots lessons={ALL_LESSONS} prog={prog} now={next?.id} size="lg" grouped />
              <p>เรียนจบ {doneCount(prog)} จาก {ALL_LESSONS.length} บท</p>
            </div>
            <p className="countdown">
              {days > 0 && <b>{days}</b>}
              <span>{days > 0 ? "วันถึงวันคัดเลือก" : "ถึงวันคัดเลือกแล้ว"}<br />{fmtDate(EXAM_DATE + 1)}</span>
            </p>
          </div>
        </div>
      </section>

      <div className="wrap"><ImportBanner userId={user.id} /></div>
      <TopicBar items={TOPICS.map((t, i) => ({ id: t.id, no: i + 1, name: t.short, done: isDone(t.id) }))} />

      {TOPICS.map((t, i) => {
        const lessons = lessonsOf(t.id);
        const now = next?.topic === t.id;
        const rows = (
          <ul className="rows">{lessons.map((l) => <LessonRow key={l.id} l={l} prog={prog} level={user.level} now={l.id === next?.id} />)}</ul>
        );
        if (isDone(t.id) && !now)
          return (
            <section key={t.id} id={t.id} className={`topic is-done${i % 2 ? " tint" : ""}`}>
              <details className="wrap">
                <summary>
                  <span className="topic-num">{i + 1}</span>
                  <h2>{t.name}</h2>
                  <Dots lessons={lessons} prog={prog} />
                  <span className="done-text">เรียนจบแล้ว</span>
                  <IconChevronDown />
                </summary>
                {rows}
              </details>
            </section>
          );
        return (
          <section key={t.id} id={t.id} className={`topic${now ? " is-current violet" : i % 2 ? " tint" : ""}`}>
            <div className="wrap topic-in">
              <div className="topic-head">
                <h2><span className="topic-num">{i + 1}</span> {t.name}</h2>
                <p className="lead">{t.can}</p>
                <TopicArt id={t.id} tone={now ? "ink" : undefined} />
              </div>
              <div>
                <p className="topic-dots">{now && <b>คุณอยู่ที่หัวข้อนี้</b>}<Dots lessons={lessons} prog={prog} now={next?.id} /></p>
                {rows}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}

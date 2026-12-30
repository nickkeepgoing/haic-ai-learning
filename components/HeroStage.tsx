import Link from "next/link";
import { COURSES, EXAM_DATE } from "@/data/courses";
import { ALL_LESSONS, daysLeft, doneCount, fmtDate, getLesson, lengthLabel, percent, thumbUrl, type FlatLesson, type ProgressMap } from "@/lib/content";
import { Avatar } from "@/components/Avatar";
import { Thumb } from "@/components/Thumb";
import { Token } from "@/components/Token";

export type Mate = { id: string; nick: string; url?: string; done: number; lastLesson?: string };

const R = 38;
const ROUND = 2 * Math.PI * R;

/** การ์ดลอยบนหน้าแรก: บทต่อไปอยู่กลาง ล้อมด้วยวันแข่ง ความคืบหน้า และเพื่อนในทีม (ข้อมูลจริงทั้งหมด) */
export function HeroStage({ hero, prog, mates }: { hero: FlatLesson; prog: ProgressMap; mates: Mate[] }) {
  const days = daysLeft();
  const done = doneCount(prog);
  const pct = percent(prog);
  return (
    <div className="stage">
      <div className="stage-side">
        <Link href="/competition" className="widget widget-sun">
          <span>ถึงวันคัดเลือก</span>
          <b>{days > 0 ? <>{days} <small>วัน</small></> : "วันนี้"}</b>
          <small>{fmtDate(EXAM_DATE + 1)}</small>
        </Link>
        <section className="widget widget-bars" aria-labelledby="bars-h">
          <h2 id="bars-h">เรียนจบแต่ละคอร์ส</h2>
          <div className="bars">
            {COURSES.map((c, i) => {
              const d = doneCount(prog, c.lessons);
              return (
                <Link key={c.id} href={`/courses/${c.id}`} title={c.name} aria-label={`${c.name} เรียนจบ ${d} จาก ${c.lessons.length} บท`}>
                  {d}/{c.lessons.length}
                  <i style={{ "--v": `${(d / c.lessons.length) * 100}%` } as React.CSSProperties} />
                  <small>คอร์ส {i + 1}</small>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      <Link href={`/lessons/${hero.id}`} className="stage-main panel">
        <Thumb src={thumbUrl(hero)} topic={hero.topic} time={lengthLabel(hero)} play eager big />
        <span className="stage-title">
          <Token l={hero} p={prog[hero.id]} size="xl" />
          <span><b>{hero.name}</b><span className="sub">{hero.title}</span></span>
        </span>
      </Link>

      <div className="stage-side">
        <div className="widget widget-ring">
          <svg className="ring" viewBox="0 0 90 90" aria-hidden="true">
            <circle cx="45" cy="45" r={R} />
            {pct > 0 && <circle cx="45" cy="45" r={R} strokeDasharray={`${(ROUND * done) / ALL_LESSONS.length} ${ROUND}`} />}
            <text x="45" y="45">{pct}%</text>
          </svg>
          <span>เรียนจบ<br /><b>{done} จาก {ALL_LESSONS.length} บท</b></span>
        </div>
        <section className="widget widget-team" aria-labelledby="mates-h">
          <h2 id="mates-h"><Link href="/team">เพื่อนในทีม</Link></h2>
          {mates.length ? (
            <ul className="mates">
              {mates.slice(0, 3).map((m) => (
                <li key={m.id}>
                  <Avatar nick={m.nick} url={m.url} />
                  <span><b>{m.nick}</b><small>{(m.lastLesson && getLesson(m.lastLesson)?.name) || "ยังไม่เริ่มเรียน"}</small></span>
                  <span>{m.done}/{ALL_LESSONS.length}</span>
                </li>
              ))}
            </ul>
          ) : <p className="sub">ส่งรหัสทีมให้เพื่อน แล้วชื่อจะขึ้นตรงนี้</p>}
        </section>
      </div>

      {mates.slice(0, 2).map((m, i) => (
        <span key={m.id} className={`cursor cursor-${i + 1}`} aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M3 3l7 18 3-8 8-3z" strokeLinejoin="round" /></svg>
          <span>{m.nick}</span>
        </span>
      ))}
    </div>
  );
}

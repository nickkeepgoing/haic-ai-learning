import type { Metadata } from "next";
import { TOPICS } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { avatarUrl } from "@/lib/avatar";
import { getProgress, getSeen, teamSummary } from "@/lib/store";
import { ALL_LESSONS, fmtDate, fmtMins, getLesson, lessonProof, type ProgressMap, type Seen } from "@/lib/content";
import { Avatar } from "@/components/Avatar";
import { IconChevronDown } from "@/components/Icons";
import { Token, Track } from "@/components/Token";

export const metadata: Metadata = { title: "ทีม" };
export const dynamic = "force-dynamic";

/** สมาชิกในทีมเดียวกัน แถวละคน 1 แผ่นต่อ 1 บท (เรียงตามชื่อ ไม่จัดอันดับ ไม่มีโน้ต) */
export default async function TeamPage() {
  const user = await requirePageUser();
  const members = await teamSummary(user);
  const [progs, pics, seens] = await Promise.all([
    Promise.all(members.map((m) => getProgress(m.id))),
    Promise.all(members.map((m) => avatarUrl(m.id))),
    Promise.all(members.map((m) => getSeen(m.id))),
  ]);
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <h1>ทีมของฉัน</h1>
          <p className="lead">{members.length > 1 ? `${members.length} คน แต่ละช่องคือ 1 บท ช่องที่มีกรอบคือบทล่าสุดของแต่ละคน` : "แต่ละช่องคือ 1 บท ช่องที่มีกรอบคือบทล่าสุดของคุณ"}</p>
        </div>
      </header>
      <div className="wrap page-body">
        <ul className="team">
          {members.map((m, i) => {
            const last = m.lastLesson ? getLesson(m.lastLesson) : undefined;
            return (
              <li key={m.id} className={`panel${m.isMe ? " is-me" : ""}`}>
                <Avatar nick={m.nick} url={pics[i]} size="lg" />
                <div className="team-who">
                  <h2>{m.nick}{m.isMe && <small> (ฉัน)</small>}</h2>
                  <p>{last ? <>อยู่ที่ <b>{last.name}</b></> : m.done ? "พร้อมเรียนต่อ" : "ยังไม่เริ่มเรียน"}</p>
                </div>
                <div className="team-dots">
                  <Track lessons={ALL_LESSONS} prog={progs[i]} now={last?.id} />
                  <p className="sub">เรียนจบ {m.done} จาก {ALL_LESSONS.length} บท{m.lastActive && ` · ล่าสุด ${fmtDate(m.lastActive)}`}</p>
                </div>
                <Proofs prog={progs[i]} seen={seens[i]} />
              </li>
            );
          })}
        </ul>
        {members.length === 1 && (
          <section className="invite">
            <h2>ชวนเพื่อนเข้าทีม</h2>
            <p>ส่งรหัสทีมให้เพื่อน แล้วให้เลือก &ldquo;สมัครครั้งแรก&rdquo; ชื่อจะขึ้นในหน้านี้ทันที</p>
          </section>
        )}
        <ol className="topic-legend">{TOPICS.map((t) => <li key={t.id} className={`t-${t.id}`}>{t.name}</li>)}</ol>
        <p className="sub">เวลาดูนับเฉพาะตอนที่คลิปเล่นอยู่ในเว็บนี้ ถ้าไปดูต่อใน YouTube หรือเว็บอื่น ระบบรู้แค่ว่าเปิดลิงก์ ไม่รู้ว่าดูนานเท่าไร โน้ตของแต่ละคนไม่แสดงในหน้านี้</p>
      </div>
    </>
  );
}

/** เรียนจริงไหม: เวลาที่คลิปเล่นและลิงก์ที่เปิด ของทุกบทที่คนนี้แตะแล้ว */
function Proofs({ prog, seen }: { prog: ProgressMap; seen: Seen }) {
  const rows = ALL_LESSONS.map((l) => ({ l, ...lessonProof(l, prog[l.id], seen) })).filter((r) => prog[r.l.id] || seen.watch[r.l.id] || r.opened.length);
  if (!rows.length) return null;
  const mins = Math.floor(Object.values(seen.watch).reduce((n, w) => n + w.secs, 0) / 60);
  const warn = rows.filter((r) => r.tone === "warn").length;
  return (
    <details className="proofs">
      <summary>
        <span>ดูคลิปในเว็บรวม <b>{fmtMins(mins) ?? "0 นาที"}</b></span>
        {warn > 0 && <span className="proof is-warn">กดจบแต่ดูไม่ครบ {warn} บท</span>}
        <span className="proofs-more">ดูทีละบท <IconChevronDown /></span>
      </summary>
      <ul>
        {rows.map(({ l, tone, text, opened }) => (
          <li key={l.id}>
            <Token l={l} p={prog[l.id]} />
            <span>
              <b>{l.name}</b>
              {opened.map((o) => <small key={o.url}>เปิดลิงก์ {o.label} เมื่อ {fmtDate(seen.links[o.url])}</small>)}
            </span>
            <span className={`proof is-${tone}`}>{text}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

import type { Metadata } from "next";
import { TOPICS } from "@/data/courses";
import { requirePageUser } from "@/lib/page";
import { avatarUrl } from "@/lib/avatar";
import { getProgress, teamSummary } from "@/lib/store";
import { ALL_LESSONS, fmtDate, getLesson } from "@/lib/content";
import { Avatar } from "@/components/Avatar";
import { Track } from "@/components/Token";

export const metadata: Metadata = { title: "ทีม" };
export const dynamic = "force-dynamic";

/** สมาชิกในทีมเดียวกัน แถวละคน 1 แผ่นต่อ 1 บท (เรียงตามชื่อ ไม่จัดอันดับ ไม่มีโน้ต) */
export default async function TeamPage() {
  const user = await requirePageUser();
  const members = await teamSummary(user);
  const progs = await Promise.all(members.map((m) => getProgress(m.id)));
  const pics = await Promise.all(members.map((m) => avatarUrl(m.id)));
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
        <p className="sub">โน้ตของแต่ละคนเป็นของส่วนตัว ไม่แสดงในหน้านี้</p>
      </div>
    </>
  );
}

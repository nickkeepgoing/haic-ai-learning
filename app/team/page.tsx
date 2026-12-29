import type { Metadata } from "next";
import { requirePageUser } from "@/lib/page";
import { teamSummary } from "@/lib/store";
import { ALL_LESSONS, fmtDate, getLesson } from "@/lib/content";
import { HeroHills } from "@/components/RouteMap";
import { IconUsers } from "@/components/Icons";

export const metadata: Metadata = { title: "ทีม" };
export const dynamic = "force-dynamic";

/** สมาชิกในทีมเดียวกัน: % บทล่าสุด และวันที่เรียนล่าสุด (ไม่จัดอันดับ ไม่มีโน้ต) */
export default async function TeamPage() {
  const user = await requirePageUser();
  const members = await teamSummary(user);
  const others = members.filter((m) => !m.isMe).length;
  return (
    <>
      <section className="hero hilly">
        <HeroHills />
        <h1>ทีมของฉัน</h1>
        <p>สมาชิก {members.length} คน เรียงตามชื่อ ไม่ได้จัดอันดับ</p>
      </section>
      {others === 0 && (
        <section className="state" style={{ marginBottom: 20 }}>
          <IconUsers />
          <h2>ยังไม่มีเพื่อนในทีม</h2>
          <p>ส่งรหัสทีมให้เพื่อนแล้วให้เลือก &ldquo;สมัครครั้งแรก&rdquo; ทุกคนที่ใช้รหัสเดียวกันจะเห็นกันในหน้านี้</p>
        </section>
      )}
      <ul className="members">
        {members.map((m) => {
          const last = m.lastLesson ? getLesson(m.lastLesson) : undefined;
          return (
            <li key={m.id} className="member">
              <span className="avatar" aria-hidden="true">{[...m.nick][0]?.toUpperCase()}</span>
              <span className="member-name">
                {m.nick}
                {m.isMe && <span className="badge badge-started">ฉัน</span>}
              </span>
              <span className="member-prog">
                <span>{m.percent}% · จบ {m.done}/{ALL_LESSONS.length} บท</span>
                <span className={`bar${m.percent === 100 ? " is-done" : ""}`} aria-hidden="true"><span style={{ width: `${m.percent}%` }} /></span>
              </span>
              <span className="member-last">
                <span>บทล่าสุด: <b>{last ? last.name : "ยังไม่เริ่ม"}</b></span>
                <span>เรียนล่าสุด: <b>{m.lastActive ? fmtDate(m.lastActive) : "–"}</b></span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="privacy">โน้ตของแต่ละคนเป็นของส่วนตัว ไม่แสดงในหน้านี้</p>
    </>
  );
}

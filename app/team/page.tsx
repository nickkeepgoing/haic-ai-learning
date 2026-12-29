import type { Metadata } from "next";
import { requirePageUser } from "@/lib/page";
import { teamSummary } from "@/lib/store";
import { ALL_LESSONS, fmtDate, getLesson } from "@/lib/content";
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
      <div className="page-head">
        <h1>ทีมของฉัน</h1>
        <p>สมาชิก {members.length} คน เรียงตามชื่อ</p>
      </div>
      {others === 0 && (
        <section className="state" style={{ marginBottom: 24 }}>
          <IconUsers />
          <h2>ยังไม่มีเพื่อนในทีม</h2>
          <p>ส่งรหัสทีมให้เพื่อนแล้วให้เลือก &ldquo;สมัครครั้งแรก&rdquo; ทุกคนที่ใช้รหัสเดียวกันจะเห็นกันในหน้านี้</p>
        </section>
      )}
      <table className="team">
        <thead><tr><th>สมาชิก</th><th>ความคืบหน้า</th><th>บทล่าสุด</th><th>เรียนล่าสุด</th></tr></thead>
        <tbody>
          {members.map((m) => {
            const last = m.lastLesson ? getLesson(m.lastLesson) : undefined;
            return (
              <tr key={m.id}>
                <th scope="row"><span className="who"><span className="avatar" aria-hidden="true">{[...m.nick][0]?.toUpperCase()}</span>{m.nick}{m.isMe && <span className="muted">(ฉัน)</span>}</span></th>
                <td><div className="prog"><div className={`bar${m.percent === 100 ? " is-done" : ""}`} aria-hidden="true"><span style={{ width: `${m.percent}%` }} /></div><span>{m.done}/{ALL_LESSONS.length} บท</span></div></td>
                <td data-l="บทล่าสุด">{last ? last.name : "ยังไม่เริ่ม"}</td>
                <td data-l="เรียนล่าสุด">{m.lastActive ? fmtDate(m.lastActive) : "–"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="privacy">โน้ตของแต่ละคนเป็นของส่วนตัว ไม่แสดงในหน้านี้</p>
    </>
  );
}

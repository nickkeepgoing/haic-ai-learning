import type { Metadata } from "next";
import { COMPETITION, EXAM_DATE } from "@/data/courses";
import { daysLeft, fmtDate } from "@/lib/content";
import { IconExternal } from "@/components/Icons";

export const metadata: Metadata = { title: "ข้อมูลการแข่ง" };

export default function CompetitionPage() {
  const days = daysLeft();
  return (
    <div className="comp">
      <div>
        <h1>การแข่งขัน HAIC</h1>
        <p className="comp-about">{COMPETITION.about}</p>
        <h2 className="list-title">กำหนดการ</h2>
        <table className="dates">
          <tbody>
            {COMPETITION.dates.map((d) => <tr key={d.date}><th scope="row">{d.date}</th><td>{d.label}</td></tr>)}
          </tbody>
        </table>
        <p className="privacy">{COMPETITION.disclaimer}</p>
      </div>
      <aside className="comp-side">
        <p>วันคัดเลือก {fmtDate(EXAM_DATE + 1)}</p>
        <p className="comp-days">{days > 0 ? `อีก ${days} วัน` : "ถึงกำหนดแล้ว"}</p>
        <a className="btn btn-primary btn-lg btn-block" href={COMPETITION.registerUrl} target="_blank" rel="noopener noreferrer">รายละเอียดและสมัคร <IconExternal /></a>
      </aside>
    </div>
  );
}

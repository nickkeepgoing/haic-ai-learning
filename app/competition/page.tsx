import type { Metadata } from "next";
import { COMPETITION, EXAM_DATE } from "@/data/courses";
import { daysLeft, fmtDate } from "@/lib/content";
import { IconExternal } from "@/components/Icons";

export const metadata: Metadata = { title: "ข้อมูลการแข่ง" };

export default function CompetitionPage() {
  const days = daysLeft();
  return (
    <>
      <div className="page-head">
        <div>
          <h1>HAIC คืออะไร</h1>
        </div>
        <p className="countdown">
          {days > 0 ? <>เหลืออีก <b>{days}</b> วัน ถึงวันคัดเลือก {fmtDate(EXAM_DATE + 1)}</> : <b>ถึงวันคัดเลือกแล้ว</b>}
        </p>
      </div>
      <p className="comp-about">{COMPETITION.about}</p>
      <h2 style={{ marginTop: 32 }}>วันสำคัญ</h2>
      <ol className="timeline">
        {COMPETITION.dates.map((d) => (
          <li key={d.date}><b>{d.date}</b>{d.label}</li>
        ))}
      </ol>
      <a className="btn btn-primary btn-lg" href={COMPETITION.registerUrl} target="_blank" rel="noopener noreferrer">
        <IconExternal /> ดูรายละเอียดและสมัคร
      </a>
      <p className="disclaimer">{COMPETITION.disclaimer}</p>
    </>
  );
}

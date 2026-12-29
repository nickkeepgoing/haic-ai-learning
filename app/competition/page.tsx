import type { Metadata } from "next";
import { COMPETITION, EXAM_DATE } from "@/data/courses";
import { daysLeft, fmtDate } from "@/lib/content";
import { HeroHills } from "@/components/RouteMap";
import { IconExternal } from "@/components/Icons";

export const metadata: Metadata = { title: "ข้อมูลการแข่ง" };

export default function CompetitionPage() {
  const days = daysLeft();
  return (
    <>
      <section className="hero hilly comp-hero">
        <HeroHills />
        <div>
          <h1>HAIC คืออะไร</h1>
          <p className="comp-about">{COMPETITION.about}</p>
          <a className="btn btn-lg btn-on-color" href={COMPETITION.registerUrl} target="_blank" rel="noopener noreferrer">
            <IconExternal /> ดูรายละเอียดและสมัคร
          </a>
        </div>
        <p className="sun sun-lg">
          {days > 0 ? <><span>เหลืออีก</span><b>{days}</b><span>วัน ถึงวันคัดเลือก<br />{fmtDate(EXAM_DATE + 1)}</span></> : <span>ถึงวันคัดเลือกแล้ว</span>}
        </p>
      </section>
      <h2 className="list-title">วันสำคัญ</h2>
      <ol className="timeline">
        {COMPETITION.dates.map((d) => (
          <li key={d.date}><b>{d.date}</b>{d.label}</li>
        ))}
      </ol>
      <p className="disclaimer">{COMPETITION.disclaimer}</p>
    </>
  );
}

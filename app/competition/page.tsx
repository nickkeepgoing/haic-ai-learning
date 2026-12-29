import type { Metadata } from "next";
import { COMPETITION } from "@/data/courses";
import { daysUntil, parseThaiDate } from "@/lib/content";
import { IconExternal } from "@/components/Icons";

export const metadata: Metadata = { title: "ข้อมูลการแข่ง" };
export const dynamic = "force-dynamic";

export default function CompetitionPage() {
  const dates = COMPETITION.dates.map((d) => ({ ...d, days: daysUntil(parseThaiDate(d.date)), left: daysUntil(parseThaiDate(d.date, true)) }));
  const nearest = dates.findIndex((d) => d.left >= 0);
  return (
    <>
      <header className="page-hero violet">
        <div className="wrap">
          <h1>การแข่งขัน HAIC</h1>
          <p className="lead">{COMPETITION.about}</p>
          <a className="btn btn-primary btn-xl" href={COMPETITION.registerUrl} target="_blank" rel="noopener noreferrer">รายละเอียดและสมัคร <IconExternal /></a>
        </div>
      </header>
      <div className="wrap page-body">
        <h2>4 วันสำคัญ</h2>
        <ol className="timeline">
          {dates.map((d, i) => (
            <li key={d.date} className={i === nearest ? "is-next violet" : d.left < 0 ? "is-past" : undefined}>
              <i className="time-dot" aria-hidden="true" />
              <span className="time-date">{d.date}</span>
              <span className="time-label">{d.label}</span>
              <span className="time-days">{d.left < 0 ? "ผ่านไปแล้ว" : d.days <= 0 ? "วันนี้" : `อีก ${d.days} วัน`}</span>
            </li>
          ))}
        </ol>
        <p className="sub">{COMPETITION.disclaimer}</p>
      </div>
    </>
  );
}

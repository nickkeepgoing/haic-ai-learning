import Link from "next/link";
import type { Level } from "@/data/courses";
import { englishHref, isSkippable, lengthLabel, statusOf, thumbUrl, type EnglishItem, type FlatLesson, type ProgressMap, glue } from "@/lib/content";
import { Thumb } from "@/components/Thumb";
import { Token } from "@/components/Token";
import { IconCheckCircle, IconExternal } from "@/components/Icons";

/** การ์ดบทเรียน: ภาพคลิป ชื่อบท ผู้สอน และป้ายสถานะที่เป็นคำ */
export function LessonCard({ l, prog, level, now }: { l: FlatLesson; prog: ProgressMap; level: Level; now?: boolean }) {
  const s = statusOf(prog[l.id]);
  return (
    <li>
      <Link href={`/lessons/${l.id}`} className="card">
        <Thumb src={thumbUrl(l)} topic={l.topic} time={lengthLabel(l)} play />
        <span className="card-body">
          <span className="card-title"><Token l={l} p={prog[l.id]} /><b className="card-name">{glue(l.name)}</b></span>
          <span className="card-by">{l.by}</span>
          {s === "done" ? <span className="tag tag-done"><IconCheckCircle /> เรียนจบแล้ว</span>
          : now ? <span className="tag tag-now">{s === "started" ? "เรียนค้างอยู่" : "เรียนบทนี้ต่อ"}</span>
          : s === "started" ? <span className="tag">กำลังเรียน</span>
          : isSkippable(l, level, prog[l.id]) && <span className="tag">ข้ามได้</span>}
        </span>
      </Link>
    </li>
  );
}

/** การ์ดสื่ออังกฤษ: คลิปเปิดในตัวเล่นของบท, Coursera เปิดแท็บใหม่ */
export function EnglishCard({ e }: { e: EnglishItem }) {
  const yt = e.kind === "youtube";
  const body = (
    <>
      <Thumb src={e.thumb} topic={e.topic} play={yt} />
      <span className="card-body">
        <b className="card-name" lang={/[ก-๙]/.test(e.title) ? undefined : "en"}>{e.title}</b>
      <span className="card-by">{e.by}</span>
      <span className="card-by">เหมาะกับบท {e.lessons.map((l) => l.name).join(", ")}</span>
      <span className="tag">{yt ? "คลิป YouTube" : <>Coursera{e.long && " คอร์สยาว"} <IconExternal /></>}</span>
      </span>
    </>
  );
  return (
    <li>
      {yt ? <Link className="card" href={englishHref(e)}>{body}</Link> : (
        <a className="card" href={e.url} target="_blank" rel="noopener noreferrer">{body}<span className="visually-hidden">(เปิดแท็บใหม่)</span></a>
      )}
    </li>
  );
}

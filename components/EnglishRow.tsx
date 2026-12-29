import Link from "next/link";
import { englishHref, type EnglishItem } from "@/lib/content";
import { Thumb } from "@/components/Thumb";
import { IconExternal } from "@/components/Icons";

/** สื่ออังกฤษ 1 รายการ: คลิปเปิดในตัวเล่นของบท, Coursera เปิดแท็บใหม่ */
export function EnglishRow({ e }: { e: EnglishItem }) {
  const yt = e.kind === "youtube";
  const body = (
    <>
      <Thumb src={e.thumb} topic={e.topic} play={yt} />
      <span className="row-text">
        <b className="row-name" lang={/[ก-๙]/.test(e.title) ? undefined : "en"}>{e.title}</b>
        <span className="sub">{[e.by, yt ? "คลิป YouTube" : `Coursera${e.long ? " คอร์สยาว" : ""}`].filter(Boolean).join(" · ")}</span>
        <span className="row-todo">เหมาะกับบท {e.lessons.map((l) => l.name).join(", ")}</span>
      </span>
      {!yt && <IconExternal />}
    </>
  );
  return (
    <li>
      {yt ? <Link className="row" href={englishHref(e)}>{body}</Link> : (
        <a className="row" href={e.url} target="_blank" rel="noopener noreferrer">{body}<span className="visually-hidden">(เปิดแท็บใหม่)</span></a>
      )}
    </li>
  );
}

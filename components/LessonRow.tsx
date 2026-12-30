import Link from "next/link";
import type { Level } from "@/data/courses";
import { isSkippable, lengthLabel, statusOf, STATUS_LABEL, thumbUrl, type FlatLesson, type ProgressMap, glue } from "@/lib/content";
import { Thumb } from "@/components/Thumb";
import { Token } from "@/components/Token";

/** บทเรียน 1 แถว: ภาพคลิป ชื่อบท และแผ่นเลขบท */
export function LessonRow({ l, prog, level, now, todo }: { l: FlatLesson; prog: ProgressMap; level: Level; now?: boolean; todo?: boolean }) {
  const s = statusOf(prog[l.id]);
  const note = s !== "new" ? STATUS_LABEL[s] : now ? "บทต่อไปของคุณ" : isSkippable(l, level, prog[l.id]) ? "ข้ามได้" : "";
  return (
    <li>
      <Link href={`/lessons/${l.id}`} className={`row${now ? " is-now" : ""}`}>
        <Thumb src={thumbUrl(l)} topic={l.topic} time={lengthLabel(l)} />
        <span className="row-text">
          <b className="row-name">{glue(l.name)}</b>
          <span className="sub">{l.by}</span>
          {todo && <span className="row-todo">ลองทำ: {glue(l.todo)}</span>}
          {note && <span className={`row-note is-${s}`}>{note}</span>}
        </span>
        <Token l={l} p={prog[l.id]} />
      </Link>
    </li>
  );
}

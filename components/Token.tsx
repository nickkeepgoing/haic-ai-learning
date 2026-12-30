import { statusOf, STATUS_LABEL, type FlatLesson, type LessonProgress, type ProgressMap } from "@/lib/content";
import { IconCheck } from "@/components/Icons";

/** แผ่นเลขบท สีตามหัวข้อ (สีอ่อน = ยังไม่เริ่ม, มีขอบ = กำลังเรียน, เต็มสี + เครื่องหมายถูก = เรียนจบ) */
export function Token({ l, p, size }: { l: Pick<FlatLesson, "topic" | "n">; p?: LessonProgress; size?: "xl" }) {
  const s = statusOf(p);
  return <span className={`token t-${l.topic} is-${s}${size ? ` token-${size}` : ""}`} aria-hidden="true">{s === "done" ? <IconCheck /> : l.n}</span>;
}

/** ความคืบหน้าทีละบท: 1 แผ่นต่อ 1 บท */
export function Track({ lessons, prog, now }: { lessons: FlatLesson[]; prog: ProgressMap; now?: string }) {
  const done = lessons.filter((l) => statusOf(prog[l.id]) === "done").length;
  return (
    <span className="track" role="img" aria-label={`เรียนจบ ${done} จาก ${lessons.length} บท`}>
      {lessons.map((l) => (
        <span key={l.id} className={l.id === now ? "is-now" : undefined} title={`${l.name}: ${STATUS_LABEL[statusOf(prog[l.id])]}`}><Token l={l} p={prog[l.id]} /></span>
      ))}
    </span>
  );
}

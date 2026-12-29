import { TOPICS } from "@/data/courses";
import { statusOf, STATUS_LABEL, type FlatLesson, type ProgressMap } from "@/lib/content";
import type { Lesson } from "@/data/courses";

type Item = Pick<Lesson | FlatLesson, "id" | "name" | "topic">;

/** ความคืบหน้า: 1 จุดต่อ 1 บท (วงโปร่ง = ยังไม่เริ่ม, มีจุดกลาง = กำลังเรียน, เขียวเต็ม = เรียนจบ) */
export function Dots({ lessons, prog, now, grouped, size = "md" }: { lessons: Item[]; prog: ProgressMap; now?: string; grouped?: boolean; size?: "sm" | "md" | "lg" }) {
  const done = lessons.filter((l) => statusOf(prog[l.id]) === "done").length;
  const dot = (l: Item) => {
    const s = statusOf(prog[l.id]);
    return <i key={l.id} className={`dot is-${s}${l.id === now ? " is-now" : ""}`} title={`${l.name}: ${STATUS_LABEL[s]}`} />;
  };
  return (
    <span className={`dots dots-${size}`} role="img" aria-label={`เรียนจบ ${done} จาก ${lessons.length} บท`}>
      {grouped ? TOPICS.map((t) => <span key={t.id} className="dot-group">{lessons.filter((l) => l.topic === t.id).map(dot)}</span>) : lessons.map(dot)}
    </span>
  );
}

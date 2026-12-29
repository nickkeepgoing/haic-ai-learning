"use client";
import { useState } from "react";
import { TOPICS, type Level, type TopicId } from "@/data/courses";
import { ALL_LESSONS, doneCount, lessonsOf, type ProgressMap } from "@/lib/content";
import { LessonCard } from "@/components/LessonCard";
import { Progress } from "@/components/Progress";

/** บทเรียนทั้งหมดเป็นการ์ด กดชื่อหัวข้อเพื่อดูเฉพาะหัวข้อนั้น */
export function LessonGrid({ prog, level, now }: { prog: ProgressMap; level: Level; now?: string }) {
  const [topic, setTopic] = useState<TopicId | "">("");
  const t = TOPICS.find((x) => x.id === topic);
  const lessons = t ? lessonsOf(t.id) : ALL_LESSONS;
  return (
    <>
      <div className="chips" role="group" aria-label="เลือกหัวข้อ">
        <button type="button" aria-pressed={!t} onClick={() => setTopic("")}>ทั้งหมด</button>
        {TOPICS.map((x) => <button key={x.id} type="button" aria-pressed={topic === x.id} onClick={() => setTopic(x.id)}>{x.name}</button>)}
      </div>
      {t && (
        <div className="grid-about">
          <p>เรียนแล้วทำอะไรได้: {t.can}</p>
          <Progress done={doneCount(prog, lessons)} total={lessons.length} />
        </div>
      )}
      <ul className="cards">{lessons.map((l) => <LessonCard key={l.id} l={l} prog={prog} level={level} now={l.id === now} />)}</ul>
    </>
  );
}

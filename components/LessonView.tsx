"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Level } from "@/data/courses";
import { fmtMins, getLesson, isSkippable, parseVideo, statusOf, STATUS_LABEL, thumbUrl, type LessonProgress, type ProgressMap } from "@/lib/content";
import { api } from "@/lib/client";
import { Thumb } from "@/components/Thumb";
import { SaveState, type Save } from "@/components/SaveState";
import {
  IconCheck, IconCheckCircle, IconChevronDown, IconChevronLeft, IconChevronRight, IconExternal, IconLink, IconVideo,
} from "@/components/Icons";

type Props = { lessonId: string; level: Level; initialProgress: ProgressMap; initialNote: string; prevId?: string; nextId?: string };

export function LessonView({ lessonId, level, initialProgress, initialNote, prevId, nextId }: Props) {
  const lesson = getLesson(lessonId)!;
  const course = lesson.course;
  const video = parseVideo(lesson);
  const [prog, setProg] = useState<ProgressMap>(initialProgress);
  const [doneSave, setDoneSave] = useState<Save>("idle");
  const st = statusOf(prog[lessonId]);
  const courseDone = course.lessons.filter((l) => statusOf(prog[l.id]) === "done").length;
  const coursePct = Math.round((courseDone / course.lessons.length) * 100);

  const setOne = (p: LessonProgress) => setProg((m) => ({ ...m, [lessonId]: p }));

  // เปิดบทนี้ = เริ่มเรียน + บทล่าสุด
  const starting = useRef<Promise<void>>(undefined);
  useEffect(() => {
    starting.current = api<{ progress: LessonProgress }>(`/api/lessons/${lessonId}/start`, "POST").then((r) => {
      if (r.ok && r.progress) setOne(r.progress);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  const toggleDone = async (want = st !== "done") => {
    setDoneSave("saving");
    await starting.current; // รอให้ "เริ่มเรียน" บันทึกเสร็จก่อน ไม่ให้เขียนทับกัน
    const r = await api<{ progress: LessonProgress }>(`/api/lessons/${lessonId}/done`, "PUT", { done: want });
    if (!r.ok || !r.progress) return setDoneSave("error");
    setOne(r.progress);
    setDoneSave("saved");
  };

  return (
    <>
      <nav className="crumbs" aria-label="ตำแหน่งหน้า">
        <Link href="/courses">คอร์ส</Link>
        <IconChevronRight />
        <Link href={`/courses/${course.id}`}>{course.name}</Link>
      </nav>

      <div className="lesson-layout">
        <div className="lesson-top">
          {video ? (
            <div className="player">
              <iframe
                src={video.embed}
                title={`วิดีโอ: ${lesson.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="practice">
              <h2>บทฝึก: ลงมือทำจริง</h2>
              <p>บทนี้ไม่มีคลิป ใช้โจทย์เก่าจาก GitHub ฝึกทำแบบจับเวลา</p>
            </div>
          )}

          <div className="lesson-head">
            <h1>{lesson.name}</h1>
            <div className="lesson-meta">
              <span>บทที่ {lesson.indexInCourse + 1} จาก {course.lessons.length}</span>
              <span>{lesson.by}</span>
              <span>{fmtMins(lesson.mins) ?? "เพลย์ลิสต์"}</span>
              <span>{video ? `ภาษา${lesson.lang}` : "บทฝึก"}</span>
              <span className={`badge${st === "done" ? " badge-done" : st === "started" ? " badge-started" : ""}`}>
                {st === "done" && <IconCheck />}
                {STATUS_LABEL[st]}
              </span>
              {isSkippable(lesson, level, prog[lessonId]) && <span className="badge badge-skip">ข้ามได้ ถ้ามั่นใจแล้ว</span>}
            </div>
            <p className="lesson-clip">{lesson.title}</p>
            <div className="lesson-actions">
              {st === "done" && nextId && (
                <Link className="btn btn-primary" href={`/lessons/${nextId}`}>ไปบทถัดไป <IconChevronRight /></Link>
              )}
              <button
                type="button"
                className={`btn ${st === "done" ? "btn-done" : "btn-primary"}`}
                aria-pressed={st === "done"}
                onClick={() => toggleDone()}
                disabled={doneSave === "saving"}
              >
                {st === "done" ? <><IconCheckCircle /> เรียนจบแล้ว · กดเพื่อยกเลิก</> : <><IconCheck /> เรียนจบบทนี้</>}
              </button>
              <a className="btn" href={lesson.url} target="_blank" rel="noopener noreferrer">
                <IconExternal /> {video ? "เปิดใน YouTube" : "เปิดโจทย์ใน GitHub"}
              </a>
              <SaveState state={doneSave} onRetry={() => toggleDone(st !== "done")} />
            </div>
          </div>
        </div>

        <aside className="lesson-side" aria-label="บทเรียนในคอร์สนี้">
          <Toc current={lessonId} prog={prog} level={level} pct={coursePct} done={courseDone} />
        </aside>

        <div className="lesson-content">
          <section className="block" aria-labelledby="task-h">
            <h2 id="task-h">ลองทำ</h2>
            <p className="task">{lesson.todo}</p>
          </section>

          {lesson.more.length > 0 && (
            <section className="block" aria-labelledby="more-h">
              <h2 id="more-h">{video ? "คลิปเพิ่มเติม" : "โจทย์เพิ่มเติม"}</h2>
              <ul className="more-list">
                {lesson.more.map((m) => {
                  const mv = parseVideo({ ...lesson, url: m.url, thumb: undefined });
                  const t = mv?.thumbId ? `https://i.ytimg.com/vi/${mv.thumbId}/hqdefault.jpg` : null;
                  return (
                    <li key={m.url}>
                      <a className={`more-item${t ? "" : " no-thumb"}`} href={m.url} target="_blank" rel="noopener noreferrer">
                        {t ? <Thumb src={t} label="คลิป" /> : <span className="more-icon">{mv ? <IconVideo /> : <IconLink />}</span>}
                        <span>
                          <b>{m.label}</b>
                          <small>{mv ? (mv.listId && !mv.videoId ? "เพลย์ลิสต์ YouTube" : "YouTube") : new URL(m.url).hostname.replace(/^www\./, "")}</small>
                        </span>
                        <IconExternal />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          <Notes lessonId={lessonId} initial={initialNote} />

          <nav className="pager" aria-label="บทก่อนหน้าและถัดไป">
            {prevId && <PagerLink id={prevId} dir="prev" />}
            {nextId && <PagerLink id={nextId} dir="next" />}
          </nav>
        </div>
      </div>
    </>
  );
}

function PagerLink({ id, dir }: { id: string; dir: "prev" | "next" }) {
  const l = getLesson(id)!;
  return (
    <Link href={`/lessons/${id}`} className={dir}>
      {dir === "prev" && <IconChevronLeft />}
      <span>
        <small>{dir === "prev" ? "บทก่อนหน้า" : "บทถัดไป"}</small>
        <b>{l.name}</b>
      </span>
      {dir === "next" && <IconChevronRight />}
    </Link>
  );
}

/** รายการบทในคอร์ส: คอมอยู่ด้านข้าง มือถืออยู่ใต้วิดีโอ (ย่อ/ขยายได้) */
function Toc({ current, prog, level, pct, done }: { current: string; prog: ProgressMap; level: Level; pct: number; done: number }) {
  const course = getLesson(current)!.course;
  const [open, setOpen] = useState(true);
  useEffect(() => {
    // มือถือเริ่มแบบย่อ เพื่อให้เห็นเนื้อหาบทก่อน
    if (matchMedia("(max-width: 860px)").matches) setOpen(false);
  }, []);
  return (
    <div className="toc">
      <div className="toc-head">
        <h2>{course.name}</h2>
        <p>เรียนจบ {done} จาก {course.lessons.length} บท</p>
        <div className={`bar${pct === 100 ? " is-done" : ""}`} aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>
      </div>
      <details open={open} onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}>
        <summary>
          <span>บทเรียนในคอร์สนี้ ({course.lessons.length})</span>
          <IconChevronDown />
        </summary>
        <ol>
          {course.lessons.map((l, i) => {
            const s = statusOf(prog[l.id]);
            return (
              <li key={l.id}>
                <Link href={`/lessons/${l.id}`} className="toc-item" aria-current={l.id === current ? "page" : undefined}>
                  <span className={`st-icon${s === "done" ? " is-done" : s === "started" ? " is-started" : ""}`} aria-hidden="true">
                    {s === "done" ? <IconCheck /> : i + 1}
                  </span>
                  <Thumb src={thumbUrl(l)} label="" practice={!parseVideo(l)} time={fmtMins(l.mins)} />
                  <span>
                    <b>{l.name}</b>
                    <small>
                      <span>{l.by}</span>
                      {!l.mins && <span>· เพลย์ลิสต์</span>}
                      {s !== "new" && <span>· {STATUS_LABEL[s]}</span>}
                      {isSkippable(l, level, prog[l.id]) && <span>· ข้ามได้</span>}
                    </small>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </details>
    </div>
  );
}

/** โน้ตส่วนตัว บันทึกอัตโนมัติ */
function Notes({ lessonId, initial }: { lessonId: string; initial: string }) {
  const [text, setText] = useState(initial);
  const [state, setState] = useState<Save>(initial ? "saved" : "idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const latest = useRef(initial);
  const saved = useRef(initial);

  const save = useCallback(async () => {
    const value = latest.current;
    if (value === saved.current) return setState(value ? "saved" : "idle");
    setState("saving");
    const r = await api(`/api/lessons/${lessonId}/note`, "PUT", { text: value });
    if (!r.ok) return setState("error");
    saved.current = value;
    setState(latest.current === value ? "saved" : "saving");
  }, [lessonId]);

  const onChange = (v: string) => {
    setText(v);
    latest.current = v;
    setState("saving");
    clearTimeout(timer.current);
    timer.current = setTimeout(save, 800);
  };

  // ออกจากหน้าก่อนบันทึก: ส่งที่เหลือทันที
  useEffect(() => {
    const flush = () => {
      if (latest.current !== saved.current) {
        fetch(`/api/lessons/${lessonId}/note`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: latest.current }), keepalive: true });
      }
    };
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      clearTimeout(timer.current);
      flush();
    };
  }, [lessonId]);

  return (
    <section className="block note-box" aria-labelledby="note-h">
      <h2 id="note-h">โน้ตของฉัน</h2>
      <label htmlFor="note" className="visually-hidden">โน้ตของฉันสำหรับบทนี้</label>
      <textarea id="note" value={text} onChange={(e) => onChange(e.target.value)} onBlur={() => { clearTimeout(timer.current); save(); }} maxLength={5000} placeholder="จดสิ่งที่ได้เรียน คำถาม หรือโค้ดที่อยากจำไว้" />
      <div className="note-foot">
        <span>เห็นเฉพาะคุณ เพื่อนในทีมไม่เห็น</span>
        <SaveState state={state} onRetry={save} />
      </div>
    </section>
  );
}

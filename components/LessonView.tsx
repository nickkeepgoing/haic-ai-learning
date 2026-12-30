"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Level } from "@/data/courses";
import { ALL_LESSONS, clipsOf, courseraUrl, fmtMins, getLesson, isSkippable, lengthLabel, statusOf, STATUS_LABEL, thumbUrl, type Clip, type LessonProgress, type ProgressMap, glue } from "@/lib/content";
import { api } from "@/lib/client";
import { Progress } from "@/components/Progress";
import { Thumb } from "@/components/Thumb";
import { Token } from "@/components/Token";
import { TopicArt } from "@/components/TopicArt";
import { SaveState, type Save } from "@/components/SaveState";
import { useWatchTime } from "@/components/useWatchTime";
import {
  IconCheck, IconChevronDown, IconChevronLeft, IconChevronRight, IconExternal,
} from "@/components/Icons";

type Props = { lessonId: string; level: Level; initialProgress: ProgressMap; initialNote: string; initialSecs: number; prevId?: string; nextId?: string; clipKey?: string };

export function LessonView({ lessonId, level, initialProgress, initialNote, initialSecs, prevId, nextId, clipKey }: Props) {
  const lesson = getLesson(lessonId)!;
  const course = lesson.course;
  const clips = clipsOf(lesson);
  // คลิปที่กำลังเล่นในหน้านี้: คลิปหลัก หรือคลิปที่เลือก (?clip= มาจากหน้าคอร์สอังกฤษ)
  const asked = clipKey ? [...clips.th, ...clips.en].find((c) => c.key === clipKey) : undefined;
  const [clip, setClip] = useState<Clip | null>(asked ?? clips.main);
  const [autoplay, setAutoplay] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const secs = useWatchTime(frame, lessonId, clip?.key, initialSecs);
  const [prog, setProg] = useState<ProgressMap>(initialProgress);
  const [doneSave, setDoneSave] = useState<Save>("idle");
  const st = statusOf(prog[lessonId]);
  const courseDone = course.lessons.filter((l) => statusOf(prog[l.id]) === "done").length;
  const play = (c: Clip) => {
    setClip(c);
    setAutoplay(true);
    player.current?.scrollIntoView({ block: "center" });
  };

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
    <div className="wrap lesson">
      <nav className="crumbs" aria-label="ตำแหน่งหน้า">
        <Link href="/courses">คอร์ส</Link>
        <IconChevronRight />
        <Link href={`/courses/${course.id}`}>{course.name}</Link>
      </nav>

      <div className="lesson-layout">
        <div className="lesson-top panel">
          <div className="player" ref={player}>
            {clip ? (
              <iframe
                key={clip.key}
                ref={frame}
                src={`${clip.embed}${autoplay ? "&autoplay=1" : ""}`}
                title={`วิดีโอ: ${clip.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : <TopicArt id={lesson.topic} />}
          </div>

          <div className="lesson-head">
            <Token l={lesson} p={prog[lessonId]} size="xl" />
            <div>
              <h1>{glue(lesson.name)}</h1>
              <p className="sub">
                {[`บทที่ ${lesson.indexInCourse + 1} จาก ${course.lessons.length}`, clip?.by ?? (clip ? undefined : lesson.by), clip && !clip.main ? undefined : lengthLabel(lesson), STATUS_LABEL[st]].filter(Boolean).map((x, i) => <span key={i} className="nb">{i > 0 && "· "}{x}</span>)}
                {isSkippable(lesson, level, prog[lessonId]) && " · ข้ามได้ ถ้ามั่นใจแล้ว"}
              </p>
              <p className="lesson-clip" aria-live="polite">{glue(clip?.title ?? lesson.title)}</p>
              {clip && <p className="sub">คุณดูไปแล้ว {fmtMins(Math.floor(secs / 60)) ?? "0 นาที"} เพื่อนในทีมเห็นเวลานี้</p>}
            </div>
          </div>
          <div className="lesson-actions">
            {st === "done" && nextId && <Link className="btn btn-primary btn-lg" href={`/lessons/${nextId}`}>ไปบทถัดไป <IconChevronRight /></Link>}
            <button
              type="button"
              className={`btn btn-lg ${st === "done" ? "btn-done" : "btn-primary"}`}
              aria-pressed={st === "done"}
              onClick={() => toggleDone()}
              disabled={doneSave === "saving"}
            >
              <IconCheck />
              {st === "done" ? "เรียนจบแล้ว กดเพื่อยกเลิก" : "เรียนจบบทนี้"}
            </button>
            {clip && !clip.main && clips.main && <button type="button" className="btn btn-lg" onClick={() => play(clips.main!)}>กลับไปคลิปหลัก</button>}
            {clip && <a className="btn btn-lg" href={clip.url} target="_blank" rel="noopener noreferrer"><IconExternal /> เปิดใน YouTube</a>}
            <SaveState state={doneSave} onRetry={() => toggleDone(st !== "done")} />
          </div>
        </div>

        <aside className="lesson-side">
          <section className={`task t-${lesson.topic}`} aria-labelledby="task-h">
            <h2 id="task-h">ลองทำ</h2>
            <p>{glue(lesson.todo)}</p>
            {(!clip || clips.links.length > 0) && (
              <div className="task-links">
                {!clip && <a className="btn btn-primary" href={lesson.url} target="_blank" rel="noopener noreferrer"><IconExternal /> {lesson.title.replace(/ \(.*\)$/, "")}</a>}
                {clips.links.map((l) => <a key={l.url} className={`btn${clip ? " btn-primary" : ""}`} href={l.url} target="_blank" rel="noopener noreferrer"><IconExternal /> {l.label}</a>)}
              </div>
            )}
          </section>
          <Toc current={lessonId} prog={prog} level={level} done={courseDone} />
        </aside>

        <div className="lesson-content">
          <ClipTabs clips={clips} current={clip?.key} onPlay={play} lesson={lesson} />
          <Notes lessonId={lessonId} initial={initialNote} />
          <nav className="pager" aria-label="บทก่อนหน้าและถัดไป">
            {prevId && <PagerLink id={prevId} dir="prev" />}
            {nextId && <PagerLink id={nextId} dir="next" />}
          </nav>
        </div>
      </div>
    </div>
  );
}

type Tab = "th" | "en" | "coursera";
const TAB_LABEL: Record<Tab, string> = { th: "คลิปไทย", en: "English clips", coursera: "Coursera" };
const TAB_KEY = "haic-clip-tab";

/** คลิปไทย / English clips / Coursera แสดงเฉพาะแท็บที่มีข้อมูล และจำแท็บที่เลือกไว้ในเครื่อง */
function ClipTabs({ clips, current, onPlay, lesson }: { clips: ReturnType<typeof clipsOf>; current?: string; onPlay: (c: Clip) => void; lesson: ReturnType<typeof getLesson> & {} }) {
  const tabs = (["th", "en", "coursera"] as Tab[]).filter((t) => clips[t].length);
  // เปิดมาจากหน้าอังกฤษ: ให้เห็นแท็บของคลิปที่กำลังเล่น
  const playing = clips.en.some((c) => c.key === current && !c.main) ? "en" : undefined;
  const [tab, setTab] = useState<Tab>(playing ?? tabs.find((t) => t !== "coursera" && clips[t].some((c) => c.main)) ?? tabs[0]);
  useEffect(() => {
    if (playing) return;
    try {
      const t = localStorage.getItem(TAB_KEY) as Tab | null;
      if (t && tabs.includes(t)) setTab(t);
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (!tabs.length) return null;

  const pick = (t: Tab) => {
    setTab(t);
    try {
      localStorage.setItem(TAB_KEY, t);
    } catch {}
  };
  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const t = tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length];
    pick(t);
    document.getElementById(`clip-tab-${t}`)?.focus();
  };

  return (
    <section className="clips" aria-label="คลิปและคอร์สของบทนี้">
      <div className="tabs" role="tablist" aria-label="เลือกภาษาของคลิป" onKeyDown={onKey}>
        {tabs.map((t) => (
          <button key={t} type="button" role="tab" id={`clip-tab-${t}`} aria-selected={tab === t} aria-controls="clip-panel" tabIndex={tab === t ? 0 : -1} onClick={() => pick(t)}>{TAB_LABEL[t]}</button>
        ))}
      </div>
      <div id="clip-panel" role="tabpanel" aria-labelledby={`clip-tab-${tab}`}>
        {tab === "coursera" ? (
          <>
            <p className="sub">บางคอร์สอาจมีค่าใช้จ่าย ตรวจเงื่อนไขก่อนสมัคร</p>
            <ul className="rows">
              {clips.coursera.map((c) => (
                <li key={c.path}>
                  <a className="row row-plain" href={courseraUrl(c.path)} target="_blank" rel="noopener noreferrer">
                    <span className="row-text"><b className="row-name">{c.title}</b><span className="sub">{[c.by, c.long && "คอร์สยาว"].filter(Boolean).join(" · ")}</span></span>
                    <IconExternal /><span className="visually-hidden">(เปิดแท็บใหม่)</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <ul className="rows">
            {clips[tab].map((c) => (
              <li key={c.key}>
                <button type="button" className={`row${c.key === current ? " is-now" : ""}`} aria-pressed={c.key === current} onClick={() => onPlay(c)}>
                  <Thumb src={c.thumb} topic={lesson.topic} time={c.main ? lengthLabel(lesson) : undefined} play={c.key !== current} />
                  <span className="row-text">
                    <b className="row-name">{c.title}</b>
                    <span className="sub">{[c.by, c.main && "คลิปหลัก"].filter(Boolean).join(" · ")}</span>
                    {c.key === current && <span className="row-note">กำลังเปิดอยู่</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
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
function Toc({ current, prog, level, done }: { current: string; prog: ProgressMap; level: Level; done: number }) {
  const course = getLesson(current)!.course;
  const [open, setOpen] = useState(true);
  useEffect(() => {
    // มือถือเริ่มแบบย่อ เพื่อให้เห็นเนื้อหาบทก่อน
    if (matchMedia("(max-width: 860px)").matches) setOpen(false);
  }, []);
  return (
    <div className="toc panel">
      <details open={open} onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}>
        <summary>
          <span>
            <b>{course.name}</b>
            <Progress done={done} total={course.lessons.length} />
          </span>
          <IconChevronDown />
        </summary>
        <ol>
          {ALL_LESSONS.filter((l) => l.course.id === course.id).map((l) => {
            const s = statusOf(prog[l.id]);
            return (
              <li key={l.id}>
                <Link href={`/lessons/${l.id}`} className="toc-item" aria-current={l.id === current ? "page" : undefined}>
                  <Token l={l} p={prog[l.id]} />
                  <Thumb src={thumbUrl(l)} topic={l.topic} />
                  <span>
                    <b>{l.name}</b>
                    <small>{[lengthLabel(l), s !== "new" ? STATUS_LABEL[s] : isSkippable(l, level, prog[l.id]) && "ข้ามได้"].filter(Boolean).join(" · ")}</small>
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
    <section className="note-box" aria-labelledby="note-h">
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

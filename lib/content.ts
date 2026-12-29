import { COURSES, EXAM_DATE, type Course, type Lesson, type Level } from "@/data/courses";

export type FlatLesson = Lesson & { course: Course; n: number; indexInCourse: number };

export const ALL_LESSONS: FlatLesson[] = COURSES.flatMap((course) =>
  course.lessons.map((l, i) => ({ ...l, course, indexInCourse: i, n: 0 })),
).map((l, i) => ({ ...l, n: i + 1 }));

export const LESSON_IDS = new Set(ALL_LESSONS.map((l) => l.id));

export const getLesson = (id: string) => ALL_LESSONS.find((l) => l.id === id);
export const getCourse = (id: string) => COURSES.find((c) => c.id === id);

/** ค้นหาบทเรียน: ต้องพบทุกคำที่พิมพ์ บทที่ชื่อตรงมาก่อน (ไม่พิมพ์อะไร = ทุกบท) */
export function searchLessons(q: string): FlatLesson[] {
  const words = q.normalize("NFC").toLowerCase().split(/\s+/).filter(Boolean);
  const inName = (l: FlatLesson) => words.every((w) => l.name.toLowerCase().includes(w));
  return ALL_LESSONS.filter((l) => {
    const text = [l.name, l.title, l.by, l.todo, l.course.name].join(" ").toLowerCase();
    return words.every((w) => text.includes(w));
  }).sort((a, b) => Number(inName(b)) - Number(inName(a)));
}

/* ---------- YouTube ---------- */
export type Video = { videoId?: string; listId?: string; thumbId?: string; embed: string; watch: string };

export function parseVideo(l: Lesson): Video | null {
  let u: URL;
  try {
    u = new URL(l.url);
  } catch {
    return null;
  }
  if (!/(^|\.)youtube\.com$/.test(u.hostname)) return null;
  const v = u.searchParams.get("v") ?? undefined;
  const list = u.searchParams.get("list") ?? undefined;
  if (!v && !list) return null;
  return {
    videoId: v,
    listId: list,
    thumbId: v ?? l.thumb,
    embed: v
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v)}?rel=0`
      : `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(list!)}&rel=0`,
    watch: l.url,
  };
}

export const thumbUrl = (l: Lesson) => {
  const v = parseVideo(l);
  return v?.thumbId ? `https://i.ytimg.com/vi/${v.thumbId}/hqdefault.jpg` : null;
};

/** ความยาวคลิป เช่น 25 นาที, 4 ชม., 25 ชม. 37 นาที */
export const fmtMins = (m?: number) =>
  !m ? undefined : m < 60 ? `${m} นาที` : `${Math.floor(m / 60)} ชม.${m % 60 ? ` ${m % 60} นาที` : ""}`;
export const courseBy = (c: Course) => [...new Set(c.lessons.map((l) => l.by))].join(", ");

/* ---------- สถานะบทเรียน ---------- */
export type LessonProgress = { startedAt?: number; doneAt?: number };
export type ProgressMap = Record<string, LessonProgress>;
export type Status = "new" | "started" | "done";

export const statusOf = (p?: LessonProgress): Status => (p?.doneAt ? "done" : p?.startedAt ? "started" : "new");
export const STATUS_LABEL: Record<Status, string> = { new: "ยังไม่เริ่ม", started: "กำลังเรียน", done: "เรียนจบ" };
export const isSkippable = (l: Lesson, level: Level, p?: LessonProgress) => l.start < level && statusOf(p) !== "done";

export const doneCount = (prog: ProgressMap, lessons: Lesson[] = ALL_LESSONS) =>
  lessons.filter((l) => statusOf(prog[l.id]) === "done").length;

export const percent = (prog: ProgressMap, lessons: Lesson[] = ALL_LESSONS) =>
  lessons.length ? Math.round((doneCount(prog, lessons) / lessons.length) * 100) : 0;

/** บทแรกที่แนะนำตามระดับพื้นฐาน */
export const recommendedStart = (level: Level) => ALL_LESSONS.find((l) => l.start >= level) ?? ALL_LESSONS[0];

/** บทที่ปุ่ม "เรียนต่อ" ควรพาไป */
export function continueLesson(prog: ProgressMap, level: Level, lastLesson?: string): FlatLesson | null {
  const last = lastLesson ? getLesson(lastLesson) : undefined;
  if (last && statusOf(prog[last.id]) !== "done") return last;
  const todo = ALL_LESSONS.filter((l) => statusOf(prog[l.id]) !== "done");
  // บทล่าสุดเรียนจบแล้ว: ไปบทถัดจากบทนั้นก่อน
  const after = last && todo.find((l) => l.n > last.n && l.start >= level);
  if (after) return after;
  return todo.find((l) => l.start >= level) ?? todo[0] ?? null;
}

/** จำนวนวันที่เหลือถึงวันคัดเลือก (เวลาไทย) */
export const daysLeft = (now = Date.now()) => Math.ceil((EXAM_DATE - now) / 86_400_000);

const TH_DATE = new Intl.DateTimeFormat("th-TH", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Bangkok" });
const TH_DATETIME = new Intl.DateTimeFormat("th-TH", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Bangkok" });
export const fmtDate = (t?: number) => (t ? TH_DATE.format(t) : "");
export const fmtDateTime = (t?: number) => (t ? TH_DATETIME.format(t) : "");

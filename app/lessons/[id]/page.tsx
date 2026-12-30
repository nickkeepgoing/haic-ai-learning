import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ALL_LESSONS, getLesson } from "@/lib/content";
import { requirePageUser } from "@/lib/page";
import { getNote, getProgress, getSeen } from "@/lib/store";
import { LessonView } from "@/components/LessonView";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const l = getLesson((await params).id);
  return { title: l ? l.name : "ไม่พบบทเรียน" };
}

export default async function LessonPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ clip?: string | string[] }> }) {
  const { id } = await params;
  const { clip } = await searchParams;
  const lesson = getLesson(id);
  if (!lesson) notFound();
  const user = await requirePageUser();
  const [prog, note, seen] = await Promise.all([getProgress(user.id), getNote(user.id, id), getSeen(user.id)]);
  const i = ALL_LESSONS.findIndex((l) => l.id === id);
  return (
    <LessonView
      key={`${id}:${clip ?? ""}`}
      lessonId={id}
      level={user.level}
      initialProgress={prog}
      initialNote={note}
      initialSecs={seen.watch[id]?.secs ?? 0}
      prevId={ALL_LESSONS[i - 1]?.id}
      clipKey={typeof clip === "string" ? clip : undefined}
      nextId={ALL_LESSONS[i + 1]?.id}
    />
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import type { TopicId } from "@/data/courses";
import { TopicArt } from "@/components/TopicArt";
import { IconPlay } from "@/components/Icons";

/** ภาพปกคลิป ถ้าไม่มีคลิปหรือโหลดไม่ได้ใช้ปกจุดของหัวข้อแทน (ytimg ส่งภาพเทาขนาด 120px เมื่อไม่มีภาพ) */
export function Thumb({ src, topic, play, eager, time }: { src: string | null; topic: TopicId; play?: boolean; eager?: boolean; time?: string }) {
  const [bad, setBad] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  // ภาพอาจโหลดเสร็จก่อน React พร้อม: ตรวจซ้ำหลังแสดงผล
  useEffect(() => {
    const el = img.current;
    if (el?.complete && el.naturalWidth <= 120) setBad(true);
  }, []);
  return (
    <span className="thumb">
      {src && !bad ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={img}
          src={src}
          alt=""
          width={480}
          height={360}
          loading={eager ? "eager" : "lazy"}
          onError={() => setBad(true)}
          onLoad={(e) => e.currentTarget.naturalWidth <= 120 && setBad(true)}
        />
      ) : <TopicArt id={topic} />}
      {time && <span className="thumb-time">{time}</span>}
      {play && <span className="thumb-play"><IconPlay /></span>}
    </span>
  );
}

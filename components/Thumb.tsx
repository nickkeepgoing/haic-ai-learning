"use client";
import { useEffect, useRef, useState } from "react";
import type { TopicId } from "@/data/courses";
import { TopicArt } from "@/components/TopicArt";
import { IconPlay } from "@/components/Icons";

/** ภาพปกคลิป ถ้าไม่มีคลิปหรือโหลดไม่ได้ใช้ปกจุดของหัวข้อแทน (ytimg ส่งภาพเทาขนาด 120px เมื่อไม่มีภาพ) */
export function Thumb({ src, topic, play, eager, big, time }: { src: string | null; topic: TopicId; play?: boolean; eager?: boolean; big?: boolean; time?: string }) {
  // ภาพใหญ่ลองขนาดเต็มก่อน แล้วค่อยถอยมาขนาดปกติ
  const sources = !src ? [] : big ? [src.replace("hqdefault", "maxresdefault"), src] : [src];
  const [i, setI] = useState(0);
  const img = useRef<HTMLImageElement>(null);
  // ภาพอาจโหลดเสร็จก่อน React พร้อม: ตรวจซ้ำหลังแสดงผล
  useEffect(() => {
    const el = img.current;
    if (el?.complete && el.naturalWidth <= 120) setI((n) => n + 1);
  }, []);
  return (
    <span className="thumb">
      {i < sources.length ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={img}
          key={sources[i]}
          src={sources[i]}
          alt=""
          width={480}
          height={360}
          loading={eager ? "eager" : "lazy"}
          onError={() => setI(i + 1)}
          onLoad={(e) => e.currentTarget.naturalWidth <= 120 && setI(i + 1)}
        />
      ) : <TopicArt id={topic} />}
      {time && <span className="thumb-time">{time}</span>}
      {play && <span className="thumb-play"><IconPlay /></span>}
    </span>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { IconCode, IconPlay, IconVideo } from "@/components/Icons";

/** ภาพปกคลิป มีภาพสำรองเมื่อโหลดไม่ได้ (ytimg ส่งภาพเทาขนาด 120px เมื่อไม่มีคลิป) */
export function Thumb({ src, label, practice, play, eager, time }: { src: string | null; label: string; practice?: boolean; play?: boolean; eager?: boolean; time?: string }) {
  const [bad, setBad] = useState(!src);
  const img = useRef<HTMLImageElement>(null);
  // ภาพอาจโหลดเสร็จก่อน React พร้อม: ตรวจซ้ำหลังแสดงผล
  useEffect(() => {
    const el = img.current;
    if (el?.complete && el.naturalWidth <= 120) setBad(true);
  }, []);
  return (
    <span className="thumb">
      {bad ? (
        <span className="thumb-fallback">
          {practice ? <IconCode /> : <IconVideo />}
          <span>{label}</span>
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={img}
          src={src!}
          alt=""
          width={480}
          height={360}
          loading={eager ? "eager" : "lazy"}
          onError={() => setBad(true)}
          onLoad={(e) => e.currentTarget.naturalWidth <= 120 && setBad(true)}
        />
      )}
      {time && <span className="thumb-time">{time}</span>}
      {play && !bad && (
        <span className="thumb-play">
          <IconPlay />
        </span>
      )}
    </span>
  );
}

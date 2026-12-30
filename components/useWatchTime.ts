"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";

type Player = { getCurrentTime(): number; getPlayerState(): number };
type YT = { Player: new (el: HTMLElement, o: { events: { onReady: (e: { target: Player }) => void } }) => Player };
declare global {
  interface Window { YT?: YT; onYouTubeIframeAPIReady?: () => void }
}

const PLAYING = 1;
const SEND_EVERY = 20; // วินาที

/** โหลด YouTube IFrame API ครั้งเดียว (https://developers.google.com/youtube/iframe_api_reference) */
let loading: Promise<YT> | undefined;
const loadYT = () => (loading ??= new Promise((resolve) => {
  if (window.YT?.Player) return resolve(window.YT);
  window.onYouTubeIframeAPIReady = () => resolve(window.YT!);
  document.head.append(Object.assign(document.createElement("script"), { src: "https://www.youtube.com/iframe_api", async: true }));
}));

/** นับเวลาที่คลิปในหน้านี้เล่นจริง แล้วส่งขึ้นเซิร์ฟเวอร์เป็นระยะ (หยุดหรือกดข้ามไม่นับ) คืนวินาทีรวมของบท */
export function useWatchTime(frame: React.RefObject<HTMLIFrameElement | null>, lessonId: string, clipKey: string | undefined, initial: number) {
  const [secs, setSecs] = useState(initial);
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    let player: Player | undefined;
    let last: { t: number; at: number } | undefined;
    let pending = 0;
    let busy = false;
    let gone = false;
    void loadYT().then((yt) => {
      if (!gone) new yt.Player(el, { events: { onReady: (e) => { player = e.target; } } });
    });
    const send = async () => {
      const n = pending;
      if (busy || n < 1) return;
      busy = true;
      const r = await api<{ secs: number }>(`/api/lessons/${lessonId}/watch`, "POST", { secs: n });
      busy = false;
      if (!r.ok) return; // เก็บไว้ส่งรอบหน้า
      pending -= n;
      if (!gone) setSecs(r.secs);
    };
    const timer = setInterval(() => {
      const now = player?.getPlayerState() === PLAYING ? { t: player.getCurrentTime(), at: Date.now() } : undefined;
      if (now && last) {
        const moved = now.t - last.t;
        if (moved > 0 && moved <= ((now.at - last.at) / 1000) * 2 + 0.5) pending += moved; // เร็วกว่านี้คือกดข้าม
      }
      if (pending >= SEND_EVERY || (last && !now)) void send(); // ครบรอบ หรือเพิ่งหยุดเล่น
      last = now;
    }, 1000);
    const flush = () => {
      if (pending < 1 || busy) return;
      void fetch(`/api/lessons/${lessonId}/watch`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ secs: pending }), keepalive: true });
      pending = 0;
    };
    window.addEventListener("pagehide", flush);
    return () => {
      gone = true;
      clearInterval(timer);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [frame, lessonId, clipKey]);
  return secs;
}

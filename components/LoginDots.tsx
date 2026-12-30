"use client";
import { useEffect, useRef } from "react";

type P = { x: number; y: number; hx: number; hy: number; vx: number; vy: number; r: number; c: string };
export const OPEN_MS = 620;

/**
 * จุดหลายร้อยจุดรวมตัวเป็นคำว่า HAIC ภายในกรอบ [data-word]
 * เมาส์หรือนิ้วผ่านแล้วจุดหลบ, open = แยกเป็นสองกลุ่มเปิดทาง
 */
export function LoginDots({ open }: { open: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const openRef = useRef<() => void>(undefined);

  useEffect(() => {
    const el = canvas.current!;
    const g = el.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999 };
    let dots: P[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let openedAt = 0;
    let alive = true;

    const build = () => {
      const box = el.getBoundingClientRect();
      const word = el.parentElement!.querySelector("[data-word]")!.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = box.width;
      h = box.height;
      el.width = w * dpr;
      el.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);

      // วาดคำลงผืนลับ แล้วเก็บตำแหน่งที่มีหมึกเป็นบ้านของจุด
      const ink = document.createElement("canvas");
      const W = (ink.width = Math.max(1, Math.round(word.width)));
      const H = (ink.height = Math.max(1, Math.round(word.height)));
      const k = ink.getContext("2d", { willReadFrequently: true })!;
      const font = (px: number) => `600 ${px}px ${getComputedStyle(document.querySelector("h1, h2")!).fontFamily}`;
      k.font = font(100);
      const m = k.measureText("HAIC");
      const cap = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      const px = 100 * Math.min((W - 4) / m.width, (H - 4) / cap);
      k.font = font(px);
      k.textAlign = "center";
      k.fillText("HAIC", W / 2, H / 2 + ((m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2) * (px / 100));
      const data = k.getImageData(0, 0, W, H).data;
      const step = Math.max(4.6, (m.width * px) / 100 / 78);
      const homes: P[] = [];
      const ox = word.left - box.left;
      const oy = word.top - box.top;
      const make = (hx: number, hy: number, r: number, c: string): P => {
        const old = dots[homes.length];
        return { hx, hy, r, c, vx: 0, vy: 0, x: old?.x ?? (still ? hx : Math.random() * w), y: old?.y ?? (still ? hy : Math.random() * h) };
      };
      for (let y = step / 2; y < H; y += step)
        for (let x = step / 2; x < W; x += step)
          if (data[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 120) homes.push(make(ox + x, oy + y, step * 0.4, homes.length % 7 ? "#2f6bff" : "#8b5cf6"));
      // จุดกระจายรอบ ๆ ที่ยังไม่เข้ากลุ่ม
      const loose = Math.min(150, Math.round((w * h) / 9000));
      for (let i = 0; i < loose; i++) homes.push(make(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 2, "#8fb0ff"));
      dots = homes;
      wake();
    };

    const draw = () => {
      g.clearRect(0, 0, w, h);
      for (const p of dots) {
        g.fillStyle = p.c;
        g.beginPath();
        g.arc(p.x, p.y, p.r, 0, 6.2832);
        g.fill();
      }
    };
    const tick = () => {
      raf = 0;
      let moving = false;
      if (openedAt) {
        const t = Math.min(1, (performance.now() - openedAt) / OPEN_MS);
        for (const p of dots) p.x += (p.hx < w / 2 ? -1 : 1) * (4 + t * t * w * 0.09);
        moving = t < 1;
      } else {
        const reach = Math.min(90, w * 0.16);
        for (const p of dots) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < reach) {
            const f = ((reach - d) / reach) * 4.2;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
          p.vx = (p.vx + (p.hx - p.x) * 0.026) * 0.84;
          p.vy = (p.vy + (p.hy - p.y) * 0.026) * 0.84;
          p.x += p.vx;
          p.y += p.vy;
          if (Math.abs(p.vx) + Math.abs(p.vy) > 0.03) moving = true;
        }
      }
      draw();
      if (moving) wake(); // นิ่งแล้วหยุดวาด ไม่กินแบตเตอรี่
    };
    const wake = () => {
      if (!alive) return;
      if (still) return draw();
      raf ||= requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      mouse.x = e.clientX - b.left;
      mouse.y = e.clientY - b.top;
      wake();
    };
    const away = (e: Event) => {
      if (e.type === "pointerup" && (e as PointerEvent).pointerType === "mouse") return;
      mouse.x = mouse.y = -9999;
      wake();
    };
    openRef.current = () => {
      openedAt = performance.now();
      wake();
    };

    const size = new ResizeObserver(() => alive && build());
    // รอฟอนต์ก่อน ไม่อย่างนั้นจุดจะเรียงตามฟอนต์สำรอง
    const family = getComputedStyle(document.querySelector("h1, h2")!).fontFamily;
    document.fonts.load(`600 100px ${family}`, "HAIC").catch(() => {}).then(() => alive && size.observe(el));
    const root = document.documentElement;
    if (!still) {
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerdown", move);
      window.addEventListener("pointerup", away);
      window.addEventListener("pointercancel", away);
      root.addEventListener("pointerleave", away);
    }
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      size.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("pointerup", away);
      window.removeEventListener("pointercancel", away);
      root.removeEventListener("pointerleave", away);
    };
  }, []);

  useEffect(() => {
    if (open) openRef.current?.();
  }, [open]);

  return <canvas ref={canvas} className="login-canvas" aria-hidden="true" />;
}

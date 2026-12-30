"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/client";
import { Avatar } from "@/components/Avatar";
import { IconAlert, IconSpinner, IconUpload } from "@/components/Icons";

const VIEW = 240; // กรอบครอบตัดบนจอ
const OUT = 256; // ขนาดรูปที่บันทึก
const MAX_FILE = 20 * 1024 * 1024;
type Pic = { el: HTMLImageElement; src: string };
type Pos = { x: number; y: number; zoom: number };

/** เปลี่ยนรูปโปรไฟล์: เลือกรูป ลากจัดตำแหน่ง ซูม แล้วบันทึก */
export function AvatarEditor({ nick, url }: { nick: string; url?: string }) {
  const router = useRouter();
  const file = useRef<HTMLInputElement>(null);
  const [pic, setPic] = useState<Pic | null>(null);
  const [pos, setPos] = useState<Pos>({ x: 0, y: 0, zoom: 1 });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [said, setSaid] = useState("");
  const drag = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => () => { if (pic) URL.revokeObjectURL(pic.src); }, [pic]);

  // ขนาดรูปที่เต็มกรอบพอดี แล้วคูณด้วยซูม
  const fit = pic ? VIEW / Math.min(pic.el.naturalWidth, pic.el.naturalHeight) : 1;
  const w = pic ? pic.el.naturalWidth * fit * pos.zoom : 0;
  const h = pic ? pic.el.naturalHeight * fit * pos.zoom : 0;
  // x, y = ระยะที่เลื่อนจากกึ่งกลาง ไม่ให้เห็นขอบนอกรูป
  const place = (p: Pos): Pos => {
    if (!pic) return p;
    const mx = (pic.el.naturalWidth * fit * p.zoom - VIEW) / 2;
    const my = (pic.el.naturalHeight * fit * p.zoom - VIEW) / 2;
    return { zoom: p.zoom, x: Math.max(-mx, Math.min(mx, p.x)), y: Math.max(-my, Math.min(my, p.y)) };
  };
  const move = (dx: number, dy: number) => setPos((p) => place({ ...p, x: p.x + dx, y: p.y + dy }));

  const choose = (f?: File) => {
    setError("");
    setSaid("");
    if (!f) return;
    if (f.size > MAX_FILE) return setError("รูปใหญ่เกิน 20 MB ลองใช้รูปที่เล็กลง");
    const src = URL.createObjectURL(f);
    const el = new Image();
    el.onload = () => {
      setPos({ x: 0, y: 0, zoom: 1 });
      setPic({ el, src });
    };
    el.onerror = () => {
      URL.revokeObjectURL(src);
      setError("เปิดรูปนี้ไม่ได้ ลองใช้ไฟล์ JPG หรือ PNG");
    };
    el.src = src;
  };

  const save = async () => {
    if (!pic) return;
    const c = document.createElement("canvas");
    c.width = c.height = OUT;
    const g = c.getContext("2d")!;
    const k = OUT / VIEW;
    g.fillStyle = "#fff"; // พื้นหลังของรูปโปร่งใส
    g.fillRect(0, 0, OUT, OUT);
    g.imageSmoothingQuality = "high";
    g.drawImage(pic.el, ((VIEW - w) / 2 + pos.x) * k, ((VIEW - h) / 2 + pos.y) * k, w * k, h * k);
    setBusy(true);
    setError("");
    const r = await api("/api/me/avatar", "PUT", { image: c.toDataURL("image/jpeg", 0.85) });
    setBusy(false);
    if (!r.ok) return setError(r.error ?? "บันทึกรูปไม่สำเร็จ ลองอีกครั้ง");
    setPic(null);
    setSaid("เปลี่ยนรูปแล้ว");
    router.refresh();
  };
  const remove = async () => {
    setBusy(true);
    setError("");
    const r = await api("/api/me/avatar", "DELETE");
    setBusy(false);
    if (!r.ok) return setError(r.error ?? "ลบรูปไม่สำเร็จ ลองอีกครั้ง");
    setSaid("ลบรูปแล้ว");
    router.refresh();
  };

  return (
    <section className="me-section panel" aria-labelledby="pic-h">
      <h2 id="pic-h">รูปโปรไฟล์</h2>
      <p>เพื่อนในทีมเห็นรูปนี้ในหน้าทีม</p>
      {error && <p className="form-error" role="alert"><IconAlert /> {error}</p>}
      <input ref={file} type="file" accept="image/*" hidden aria-label="เลือกรูปโปรไฟล์" onChange={(e) => { choose(e.target.files?.[0]); e.target.value = ""; }} />
      {pic ? (
        <div className="crop">
          <div
            className="crop-view"
            role="group"
            tabIndex={0}
            aria-label="ลากหรือกดปุ่มลูกศรเพื่อจัดตำแหน่งรูป"
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, y: e.clientY }; }}
            onPointerMove={(e) => {
              if (!drag.current) return;
              move(e.clientX - drag.current.x, e.clientY - drag.current.y);
              drag.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={() => { drag.current = null; }}
            onPointerCancel={() => { drag.current = null; }}
            onKeyDown={(e) => {
              const d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
              if (!d) return;
              e.preventDefault();
              move(d[0], d[1]);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={pic.src} alt="" draggable={false} style={{ width: w, height: h, left: (VIEW - w) / 2 + pos.x, top: (VIEW - h) / 2 + pos.y }} />
          </div>
          <div className="crop-side">
            <label htmlFor="zoom">ซูม</label>
            <input id="zoom" type="range" min={1} max={3} step={0.01} value={pos.zoom} onChange={(e) => { const z = Number(e.target.value); setPos((p) => place({ zoom: z, x: (p.x * z) / p.zoom, y: (p.y * z) / p.zoom })); }} />
            <span className="hint">ลากรูปเพื่อจัดตำแหน่ง</span>
            <div className="pic-actions">
              <button type="button" className="btn btn-primary" onClick={save} disabled={busy}>{busy && <IconSpinner />} บันทึกรูป</button>
              <button type="button" className="btn" onClick={() => setPic(null)} disabled={busy}>ยกเลิก</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="pic-now">
          <Avatar nick={nick} url={url} size="xl" />
          <div className="pic-actions">
            <button type="button" className="btn btn-primary" onClick={() => file.current?.click()} disabled={busy}><IconUpload /> {url ? "เปลี่ยนรูป" : "อัปโหลดรูป"}</button>
            {url && <button type="button" className="btn" onClick={remove} disabled={busy}>ลบรูป</button>}
            <span className="sub" role="status">{said}</span>
          </div>
        </div>
      )}
    </section>
  );
}

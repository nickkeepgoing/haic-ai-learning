"use client";
import Link from "next/link";
import { useState } from "react";
import { LEVELS, type Level } from "@/data/courses";
import { recommendedStart } from "@/lib/content";
import { api } from "@/lib/client";
import { SaveState, type Save } from "@/components/SaveState";

/** เปลี่ยนพื้นฐาน (บันทึกทันที) และออกจากระบบ */
export function MeForm({ level: initial }: { level: Level }) {
  const [level, setLevel] = useState<Level>(initial);
  const [save, setSave] = useState<Save>("idle");
  const [wanted, setWanted] = useState<Level>(initial);
  const [out, setOut] = useState(false);

  const change = async (l: Level) => {
    const prev = level;
    setLevel(l);
    setWanted(l);
    setSave("saving");
    const r = await api("/api/me/level", "PUT", { level: l });
    if (!r.ok) {
      setLevel(prev);
      return setSave("error");
    }
    setSave("saved");
  };
  const logout = async () => {
    setOut(true);
    await api("/api/auth/logout", "POST");
    window.location.href = "/login";
  };
  const start = recommendedStart(level);

  return (
    <div className="me-grid">
      <section className="me-section" aria-labelledby="lv-h">
        <h2 id="lv-h">พื้นฐานของฉัน</h2>
        <p>ใช้แนะนำบทเริ่มต้น บทที่ง่ายกว่าระดับนี้จะขึ้นว่า &ldquo;ข้ามได้&rdquo; เปลี่ยนได้ทุกเมื่อ</p>
        <fieldset className="field">
          <legend className="visually-hidden">เลือกพื้นฐาน</legend>
          <div className="levels">
            {LEVELS.map((l) => (
              <label key={l.value} className="level-opt">
                <input type="radio" name="level" value={l.value} checked={level === l.value} onChange={() => change(l.value)} />
                {l.label}
              </label>
            ))}
          </div>
        </fieldset>
        <SaveState state={save} onRetry={() => change(wanted)} />
        <p style={{ marginTop: 8 }}>บทที่แนะนำให้เริ่ม: <Link className="tap" href={`/lessons/${start.id}`}>{start.name}</Link></p>
      </section>
      <section className="me-section" aria-labelledby="out-h">
        <h2 id="out-h">ออกจากระบบ</h2>
        <p>ความคืบหน้าและโน้ตเก็บไว้ในบัญชี เข้าใหม่จากเครื่องไหนก็ได้ด้วยรหัสทีม ชื่อเล่น และ PIN</p>
        <button className="btn" onClick={logout} disabled={out}>{out ? "กำลังออก…" : "ออกจากระบบ"}</button>
      </section>
    </div>
  );
}

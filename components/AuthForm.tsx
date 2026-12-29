"use client";
import { useState } from "react";
import { COURSES, LEVELS, type Level } from "@/data/courses";
import { api } from "@/lib/client";
import { ALL_LESSONS, getLesson, thumbUrl } from "@/lib/content";
import { Thumb } from "@/components/Thumb";
import { IconAlert, IconSpinner } from "@/components/Icons";

// ภาพบทเรียนที่โชว์ในหน้าเข้าสู่ระบบ (รหัสบทจาก data/courses.ts)
const COVERS = ["py", "tree", "pd", "kg", "ml", "viz"].flatMap((id) => getLesson(id) ?? []);

/** เข้าสู่ระบบ / สมัครครั้งแรก ด้วย รหัสทีม + ชื่อเล่น + PIN 6 หลัก */
export function AuthForm() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPin, setShowPin] = useState(false);
  const [level, setLevel] = useState<Level | null>(null);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const pin = String(f.get("pin") ?? "");
    if (!/^\d{6}$/.test(pin)) return setError("PIN ต้องเป็นตัวเลข 6 หลัก");
    if (mode === "signup") {
      if (pin !== String(f.get("pin2") ?? "")) return setError("PIN สองช่องไม่ตรงกัน");
      if (level === null) return setError("กรุณาเลือกพื้นฐานของคุณ");
    }
    setBusy(true);
    setError("");
    const r = await api<{ start?: string }>(`/api/auth/${mode}`, "POST", {
      team: f.get("team"),
      nick: f.get("nick"),
      pin,
      level,
    });
    if (!r.ok) {
      setBusy(false);
      return setError(r.error ?? "เกิดข้อผิดพลาด ลองอีกครั้ง");
    }
    window.location.href = "/";
  };

  const login = mode === "login";

  return (
    <div className="auth">
      <section className="auth-intro">
        <div className="auth-pitch">
          <h2>เรียน AI เพื่อเตรียมแข่ง HAIC</h2>
          <p>คลิปที่คัดมาแล้ว เรียงตั้งแต่ Python พื้นฐานจนถึงซ้อมทำโจทย์จริง</p>
          <ul className="auth-wall" aria-hidden="true">
            {COVERS.map((l) => <li key={l.id}><Thumb src={thumbUrl(l)} label={l.name} eager /></li>)}
          </ul>
          <p className="auth-count">{COURSES.length} คอร์ส {ALL_LESSONS.length} บทเรียน เรียนฟรีทั้งหมด</p>
        </div>
      </section>
      <div className="auth-card">
        <h1>{login ? "เข้าสู่ระบบ" : "สมัครครั้งแรก"}</h1>
        <p className="auth-sub">{login ? "เรียนต่อจากบทที่ค้างไว้ได้จากทุกเครื่อง" : "ใช้แค่รหัสทีมกับชื่อเล่น ไม่ต้องใช้อีเมล"}</p>
        <form onSubmit={submit} noValidate>
          {error && (
            <p className="form-error" role="alert">
              <IconAlert /> {error}
            </p>
          )}
          <div className="field">
            <label htmlFor="team">รหัสทีม</label>
            <input id="team" name="team" type="text" autoComplete="off" autoCapitalize="none" spellCheck={false} required />
            <span className="hint">ขอจากหัวหน้าทีม คนรหัสเดียวกันจะอยู่ทีมเดียวกัน</span>
          </div>
          <div className="field">
            <label htmlFor="nick">ชื่อเล่น</label>
            <input id="nick" name="nick" type="text" autoComplete="username" maxLength={20} required />
          </div>
          <div className="field">
            <div className="label-row">
              <label htmlFor="pin">PIN 6 หลัก</label>
              <button type="button" className="text-btn" aria-pressed={showPin} onClick={() => setShowPin(!showPin)}>{showPin ? "ซ่อน PIN" : "แสดง PIN"}</button>
            </div>
            <input id="pin" name="pin" className="pin" type={showPin ? "text" : "password"} inputMode="numeric" pattern="\d{6}" maxLength={6} autoComplete={mode === "login" ? "current-password" : "new-password"} required />
            {mode === "signup" && <span className="hint">ตั้งเองและจำไว้ ใช้เข้าจากเครื่องอื่น</span>}
          </div>
          {mode === "signup" && (
            <>
              <div className="field">
                <label htmlFor="pin2">ใส่ PIN อีกครั้ง</label>
                <input id="pin2" name="pin2" className="pin" type={showPin ? "text" : "password"} inputMode="numeric" maxLength={6} autoComplete="new-password" required />
              </div>
              <fieldset className="field">
                <legend>พื้นฐานของคุณตอนนี้</legend>
                <div className="levels">
                  {LEVELS.map((l) => (
                    <label key={l.value} className="level-opt">
                      <input type="radio" name="level" value={l.value} checked={level === l.value} onChange={() => setLevel(l.value)} />
                      {l.label}
                    </label>
                  ))}
                </div>
                <span className="hint">ใช้แนะนำบทเริ่มต้น บทก่อนหน้าจะขึ้นว่า &ldquo;ข้ามได้&rdquo; เปลี่ยนทีหลังได้</span>
              </fieldset>
            </>
          )}
          <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={busy}>
            {busy && <IconSpinner />}
            {login ? "เข้าสู่ระบบ" : "สมัครและเริ่มเรียน"}
          </button>
        </form>
        <p className="auth-switch">
          {login ? "ยังไม่มีบัญชี?" : "มีบัญชีแล้ว?"}{" "}
          <button type="button" className="text-btn" onClick={() => { setMode(login ? "signup" : "login"); setError(""); }}>{login ? "สมัครครั้งแรก" : "เข้าสู่ระบบ"}</button>
        </p>
        <p className="auth-foot">เก็บเฉพาะชื่อเล่นและความคืบหน้าการเรียน ไม่เก็บอีเมลหรือข้อมูลส่วนตัวอื่น</p>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import { LEVELS, type Level } from "@/data/courses";
import { api } from "@/lib/client";
import { LoginDots, OPEN_MS } from "@/components/LoginDots";
import { PinInput } from "@/components/PinInput";
import { TopicArt } from "@/components/TopicArt";
import { IconAlert, IconSpinner } from "@/components/Icons";

type Mode = "login" | "signup";
const TABS: { mode: Mode; label: string }[] = [
  { mode: "login", label: "เข้าสู่ระบบ" },
  { mode: "signup", label: "สมัครครั้งแรก" },
];

/** เข้าสู่ระบบ / สมัครครั้งแรก ด้วย รหัสทีม + ชื่อเล่น + PIN 6 หลัก */
export function AuthForm() {
  const [mode, setMode] = useState<Mode>("login");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  // เก็บค่าทุกช่องไว้ที่นี่ สลับแท็บแล้วไม่หาย
  const [team, setTeam] = useState("");
  const [nick, setNick] = useState("");
  const [pin, setPin] = useState("");
  const [pin2, setPin2] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [level, setLevel] = useState<Level | null>(null);
  const login = mode === "login";

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pin)) return setError("PIN ต้องเป็นตัวเลข 6 หลัก");
    if (!login) {
      if (pin !== pin2) return setError("PIN สองช่องไม่ตรงกัน");
      if (level === null) return setError("กรุณาเลือกพื้นฐานของคุณ");
    }
    setBusy(true);
    setError("");
    const r = await api<{ start?: string }>(`/api/auth/${mode}`, "POST", { team, nick, pin, level });
    if (!r.ok) {
      setBusy(false);
      return setError(r.error ?? "เกิดข้อผิดพลาด ลองอีกครั้ง");
    }
    setOpen(true);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => { window.location.href = "/"; }, still ? 0 : OPEN_MS);
  };

  const pick = (m: Mode) => {
    setMode(m);
    setError("");
  };
  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const next = login ? "signup" : "login";
    pick(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <div className={`login${open ? " is-open" : ""}`}>
      <LoginDots open={open} />
      <section className="login-stage">
        <h1 className="visually-hidden">HAIC เรียน AI</h1>
        <div className="login-word" data-word aria-hidden="true" />
        <p>เรียน AI ตั้งแต่ Python ตัวแรก จนถึงวันแข่ง</p>
        <div className="login-tiles" aria-hidden="true"><TopicArt id="python" whole /><TopicArt id="ml" whole /><TopicArt id="deep" whole /><TopicArt id="apply" whole /></div>
      </section>
      <div className="login-panel">
        <div className="tabs" role="tablist" aria-label="เลือกวิธีเข้าใช้" onKeyDown={onTabKey}>
          {TABS.map((t) => (
            <button key={t.mode} type="button" role="tab" id={`tab-${t.mode}`} aria-selected={mode === t.mode} aria-controls="auth-panel" tabIndex={mode === t.mode ? 0 : -1} onClick={() => pick(t.mode)}>
              {t.label}
            </button>
          ))}
        </div>
        <form id="auth-panel" role="tabpanel" aria-labelledby={`tab-${mode}`} onSubmit={submit} noValidate>
          {error && <p className="form-error" role="alert"><IconAlert /> {error}</p>}
          <div className="field">
            <label htmlFor="team">รหัสทีม</label>
            <input id="team" name="team" type="text" value={team} onChange={(e) => setTeam(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} aria-describedby={login ? undefined : "team-hint"} required />
            {!login && <span className="hint" id="team-hint">ขอจากหัวหน้าทีม คนรหัสเดียวกันจะอยู่ทีมเดียวกัน</span>}
          </div>
          <div className="field">
            <label htmlFor="nick">ชื่อเล่น</label>
            <input id="nick" name="nick" type="text" value={nick} onChange={(e) => setNick(e.target.value)} autoComplete="username" maxLength={20} required />
          </div>
          <div className="field">
            <div className="label-row">
              <label htmlFor="pin">PIN 6 หลัก</label>
              <button type="button" className="text-btn" aria-pressed={showPin} onClick={() => setShowPin(!showPin)}>{showPin ? "ซ่อน PIN" : "แสดง PIN"}</button>
            </div>
            <PinInput id="pin" value={pin} onChange={setPin} show={showPin} autoComplete={login ? "current-password" : "new-password"} />
            {!login && <span className="hint">ตั้งเองและจำไว้ ใช้เข้าจากเครื่องอื่น</span>}
          </div>
          {!login && (
            <>
              <div className="field">
                <label htmlFor="pin2">ใส่ PIN อีกครั้ง</label>
                <PinInput id="pin2" value={pin2} onChange={setPin2} show={showPin} autoComplete="new-password" />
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
                <span className="hint">ใช้แนะนำบทเริ่มต้น เปลี่ยนทีหลังได้</span>
              </fieldset>
            </>
          )}
          <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={busy}>
            {busy && <IconSpinner />}
            {login ? "เข้าสู่ระบบ" : "สมัครและเริ่มเรียน"}
          </button>
        </form>
        <p className="login-foot">เก็บเฉพาะชื่อเล่นและความคืบหน้า ไม่เก็บอีเมล</p>
      </div>
    </div>
  );
}

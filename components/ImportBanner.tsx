"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { IconUpload } from "@/components/Icons";
import { api } from "@/lib/client";

const KEY = "haic-clips-v1"; // ข้อมูลจากเว็บเวอร์ชันเก่า
const ASKED = "haic-import-asked";

/** ถามว่าจะนำความคืบหน้าเดิมในเครื่องนี้เข้าบัญชีไหม */
export function ImportBanner({ userId }: { userId: string }) {
  const router = useRouter();
  const [old, setOld] = useState<{ lv: number; done: string[] } | null>(null);
  const [state, setState] = useState<"ask" | "busy" | "done" | "error">("ask");
  const [n, setN] = useState(0);

  useEffect(() => {
    try {
      if (localStorage.getItem(ASKED)?.split(",").includes(userId)) return;
      const o = JSON.parse(localStorage.getItem(KEY) ?? "null");
      const done = o?.done && typeof o.done === "object" ? Object.keys(o.done).filter((k) => o.done[k]) : [];
      if (done.length) setOld({ lv: Number(o.lv) || 0, done });
    } catch {}
  }, [userId]);

  const remember = () => {
    try {
      const prev = localStorage.getItem(ASKED);
      localStorage.setItem(ASKED, prev ? `${prev},${userId}` : userId);
    } catch {}
  };
  const doImport = async () => {
    if (!old) return;
    setState("busy");
    const r = await api<{ imported: number }>("/api/me/import", "POST", old);
    if (!r.ok) return setState("error");
    remember();
    setN(r.imported);
    setState("done");
    router.refresh();
  };
  const skip = () => {
    remember();
    setOld(null);
  };

  if (!old) return null;
  if (state === "done")
    return (
      <div className="notice" role="status">
        <IconUpload />
        <p>นำเข้าแล้ว {n} บท</p>
        <div className="notice-actions"><button className="btn" onClick={() => setOld(null)}>ปิด</button></div>
      </div>
    );
  return (
    <div className={`notice${state === "error" ? " is-error" : ""}`} role="region" aria-label="นำเข้าความคืบหน้าเดิม">
      <IconUpload />
      <p>
        {state === "error"
          ? "นำเข้าไม่สำเร็จ ลองอีกครั้ง"
          : `เครื่องนี้มีความคืบหน้าจากเว็บเดิม ${old.done.length} บท นำเข้าบัญชีของคุณไหม`}
      </p>
      <div className="notice-actions">
        <button className="btn btn-primary" onClick={doImport} disabled={state === "busy"}>
          {state === "busy" ? "กำลังนำเข้า…" : state === "error" ? "ลองอีกครั้ง" : "นำเข้า"}
        </button>
        <button className="btn" onClick={skip} disabled={state === "busy"}>ไม่ต้อง</button>
      </div>
    </div>
  );
}

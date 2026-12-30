"use client";
import { useEffect } from "react";
import { api } from "@/lib/client";

/** บันทึกว่าเปิดลิงก์นอกเว็บของบทเรียนไหน (ฟังที่เดียว ใช้ได้ทุกหน้า) */
export function LinkLog({ urls }: { urls: string[] }) {
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const url = e.button < 2 && (e.target as Element).closest?.("a[target=_blank]")?.getAttribute("href");
      if (url && urls.includes(url)) void api("/api/links", "POST", { url });
    };
    document.addEventListener("click", on);
    document.addEventListener("auxclick", on); // คลิกกลาง
    return () => {
      document.removeEventListener("click", on);
      document.removeEventListener("auxclick", on);
    };
  }, [urls]);
  return null;
}

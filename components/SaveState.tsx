"use client";
import { IconAlert, IconCheck, IconSpinner } from "@/components/Icons";

export type Save = "idle" | "saving" | "saved" | "error";

/** บอกสถานะการบันทึกให้ชัด */
export function SaveState({ state, onRetry, savedText = "บันทึกแล้ว" }: { state: Save; onRetry?: () => void; savedText?: string }) {
  return (
    <span className={`save-state${state === "saved" ? " is-ok" : state === "error" ? " is-error" : ""}`} role="status" aria-live="polite">
      {state === "saving" && <><IconSpinner /> กำลังบันทึก…</>}
      {state === "saved" && <><IconCheck /> {savedText}</>}
      {state === "error" && (
        <>
          <IconAlert /> บันทึกไม่สำเร็จ
          {onRetry && <button type="button" onClick={onRetry}>ลองอีกครั้ง</button>}
        </>
      )}
    </span>
  );
}

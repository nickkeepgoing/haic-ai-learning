"use client";
import { DotMessage } from "@/components/DotMessage";

// หน้าตาตอนผิดพลาด
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <DotMessage alert title="โหลดข้อมูลไม่สำเร็จ" text="อาจเป็นเพราะอินเทอร์เน็ตหรือเซิร์ฟเวอร์ขัดข้องชั่วคราว ความคืบหน้าที่บันทึกแล้วไม่หาย">
      <button className="btn btn-primary btn-xl" onClick={() => retry()}>ลองอีกครั้ง</button>
    </DotMessage>
  );
}

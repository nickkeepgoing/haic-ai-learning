"use client";
import { IconAlert } from "@/components/Icons";

// หน้าตาตอนผิดพลาด
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="state" role="alert">
      <IconAlert />
      <h1>โหลดข้อมูลไม่สำเร็จ</h1>
      <p>อาจเป็นเพราะอินเทอร์เน็ตหรือเซิร์ฟเวอร์ขัดข้องชั่วคราว ความคืบหน้าที่บันทึกแล้วไม่หาย</p>
      <button className="btn btn-primary" onClick={reset}>ลองอีกครั้ง</button>
    </section>
  );
}

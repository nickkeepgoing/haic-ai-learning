import Link from "next/link";
import { DotMessage } from "@/components/DotMessage";

export default function NotFound() {
  return (
    <DotMessage title="ไม่พบหน้านี้" text="ลิงก์อาจผิด หรือบทเรียนนี้ถูกย้ายแล้ว">
      <Link className="btn btn-primary btn-xl" href="/">กลับหน้าแรก</Link>
    </DotMessage>
  );
}

import Link from "next/link";
import { IconBook } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="state">
      <IconBook />
      <h1>ไม่พบหน้านี้</h1>
      <p>ลิงก์อาจผิด หรือบทเรียนนี้ถูกย้ายแล้ว</p>
      <Link className="btn btn-primary" href="/">กลับหน้าแรก</Link>
    </section>
  );
}

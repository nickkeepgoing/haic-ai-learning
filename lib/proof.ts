/** ตัดสินว่า "เรียนจริงไหม" จากเวลาที่คลิปเล่นและลิงก์ที่เปิด (ไม่มี import เพื่อให้ทดสอบตรง ๆ ได้: npm test) */
export type Watch = { secs: number; at: number };
export type Proof = { tone: "ok" | "warn" | "none"; text: string };

const ENOUGH = 0.7; // ดูถึง 70% ของคลิปถือว่าดูจริง
const NO_LENGTH = 10 * 60; // เพลย์ลิสต์หรือคลิปที่ให้ดูบางส่วน: ไม่มีความยาวให้เทียบ ใช้ 10 นาที

/**
 * รวมเวลาที่เบราว์เซอร์แจ้งมา: นับได้ไม่เกินเวลาที่ผ่านไปจริง (เผื่อเล่นเร็ว 2 เท่า)
 * ponytail: คนที่เขียนโค้ดยิง API เองยังโกงได้ พอสำหรับเพื่อนในทีมเดียวกัน
 */
export function addWatch(prev: Watch | undefined, secs: number, now: number): Watch {
  const room = prev ? ((now - prev.at) / 1000) * 2 + 5 : 60;
  return { secs: Math.round((prev?.secs ?? 0) + Math.max(0, Math.min(secs, room, 120))), at: now };
}

/** goal = ความยาวคลิปเป็นนาที, isClip = false คือบทที่เป็นลิงก์ ไม่ใช่คลิป, tracked = กดจบหลังมีระบบเก็บเวลา */
export function proofOf(x: { isClip: boolean; goal?: number; secs: number; opened: number; done: boolean; tracked: boolean }): Proof {
  const mins = Math.floor(x.secs / 60);
  const amount = x.goal ? `${Math.min(mins, x.goal)} จาก ${x.goal} นาที` : `${mins} นาที`;
  const enough = x.isClip ? x.secs >= (x.goal ? x.goal * 60 * ENOUGH : NO_LENGTH) : x.opened > 0;
  if (enough) return { tone: "ok", text: x.isClip ? `ดูจริง ${amount}` : "เปิดโจทย์แล้ว" };
  if (x.done && !x.tracked) return { tone: "none", text: "จบก่อนเริ่มเก็บเวลาดู" };
  if (x.done) return { tone: "warn", text: mins ? `กดจบ แต่ดูแค่ ${amount}` : x.opened ? "กดจบ แต่พบแค่การเปิดลิงก์" : x.isClip ? "กดจบ แต่ไม่พบการดูคลิป" : "กดจบ แต่ยังไม่ได้เปิดโจทย์" };
  return { tone: "none", text: mins ? `ดูไป ${amount}` : x.opened ? "เปิดลิงก์แล้ว" : "เข้าหน้าบทเรียนแล้ว ยังไม่ได้ดู" };
}

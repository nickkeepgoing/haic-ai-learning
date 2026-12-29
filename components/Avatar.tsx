/** รูปโปรไฟล์ ถ้ายังไม่มีรูปใช้ตัวอักษรแรกของชื่อ */
export function Avatar({ nick, url, size }: { nick: string; url?: string; size?: "md" | "lg" | "xl" }) {
  return (
    <span className={`avatar${size ? ` avatar-${size}` : ""}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {url ? <img src={url} alt="" /> : [...nick][0]?.toUpperCase()}
    </span>
  );
}

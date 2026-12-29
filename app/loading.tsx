// หน้าตาตอนกำลังโหลด: 15 จุดเต้นเป็นคลื่น
export default function Loading() {
  return (
    <div className="loading violet" role="status">
      <span className="visually-hidden">กำลังโหลด…</span>
      {Array.from({ length: 15 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 70}ms` }} />)}
    </div>
  );
}

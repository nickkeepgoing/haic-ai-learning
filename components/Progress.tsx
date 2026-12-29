/** แถบความคืบหน้าพร้อมข้อความ เช่น "เรียนจบ 4 จาก 15 บท" */
export function Progress({ done, total }: { done: number; total: number }) {
  return (
    <span className="progress">
      <span className="progress-bar" aria-hidden="true"><i style={{ width: `${(done / total) * 100}%` }} /></span>
      <span className="progress-text">{done === total ? "เรียนจบครบแล้ว" : `เรียนจบ ${done} จาก ${total} บท`}</span>
    </span>
  );
}

// หน้าตาตอนกำลังโหลด
export default function Loading() {
  return (
    <div aria-busy="true" aria-label="กำลังโหลด">
      <span className="visually-hidden">กำลังโหลด…</span>
      <div className="skel" style={{ height: 40, width: "45%", marginBottom: 24 }} />
      <div className="skel" style={{ aspectRatio: "16 / 6", width: "100%", borderRadius: 16 }} />
      <div className="skel" style={{ height: 72, marginTop: 20, borderRadius: 14 }} />
    </div>
  );
}

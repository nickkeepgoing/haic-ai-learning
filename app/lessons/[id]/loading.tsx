export default function Loading() {
  return (
    <div aria-busy="true" aria-label="กำลังโหลดบทเรียน" className="lesson-layout">
      <div className="lesson-top">
        <div className="skel" style={{ aspectRatio: "16 / 9", borderRadius: 14 }} />
        <div className="skel" style={{ height: 36, width: "60%", marginTop: 20 }} />
        <div className="skel" style={{ height: 52, width: 220, marginTop: 16 }} />
      </div>
      <div className="lesson-side"><div className="skel" style={{ height: 320, borderRadius: 14 }} /></div>
    </div>
  );
}

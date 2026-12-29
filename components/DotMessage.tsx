/** หน้าข้อความเต็มจอ (ไม่พบหน้า / ผิดพลาด): จุดที่ยังไม่เข้ากลุ่ม */
export function DotMessage({ title, text, children, alert }: { title: string; text: string; children: React.ReactNode; alert?: boolean }) {
  return (
    <section className="message violet" role={alert ? "alert" : undefined}>
      <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Array.from({ length: 90 }, (_, i) => {
          const x = (i * 197.3) % 1200;
          const y = (i * 131.7 + ((i * i) % 53) * 7) % 600;
          return <circle key={i} cx={Math.round(x)} cy={Math.round(y)} r={3 + (i % 4) * 2.5} />;
        })}
      </svg>
      <div className="wrap">
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        {children}
      </div>
    </section>
  );
}

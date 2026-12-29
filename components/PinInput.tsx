"use client";

/** PIN 6 ช่อง แต่เป็น input จริงช่องเดียว จึงวางเลขและใช้ตัวจัดการรหัสผ่านได้ */
export function PinInput({ id, value, onChange, show, autoComplete }: { id: string; value: string; onChange: (v: string) => void; show: boolean; autoComplete: string }) {
  return (
    <div className="pin">
      <input
        id={id}
        name={id}
        type={show ? "text" : "password"}
        inputMode="numeric"
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 6))}
        required
      />
      <div className="pin-cells" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={i === Math.min(value.length, 5) ? "is-next" : undefined}>{value[i] && (show ? value[i] : <i />)}</span>
        ))}
      </div>
    </div>
  );
}

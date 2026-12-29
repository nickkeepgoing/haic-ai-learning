/**
 * ภาพประกอบประจำคอร์ส วาดจากสิ่งที่เรียนในคอร์สนั้น (ผูกกับ id คอร์สใน data/courses.ts)
 * data = กราฟแท่ง, tabular = ต้นไม้ตัดสินใจ, deep = โครงข่ายประสาทเทียม, practice = นาฬิกาจับเวลา
 */
const LAYERS: [number, number[]][] = [[24, [50, 100, 150]], [100, [28, 76, 124, 172]], [176, [70, 130]]];
const WIRES = LAYERS.slice(0, -1).flatMap(([x, ys], i) =>
  ys.flatMap((y) => LAYERS[i + 1][1].map((y2) => `M${x} ${y}L${LAYERS[i + 1][0]} ${y2}`)),
).join("");

const ART: Record<string, React.ReactNode> = {
  data: (
    <>
      <path d="M14 14v172h172" fill="none" strokeWidth={8} />
      <g stroke="none">
        <rect x={34} y={112} width={28} height={62} rx={6} opacity={0.55} />
        <rect x={72} y={76} width={28} height={98} rx={6} opacity={0.75} />
        <rect x={110} y={96} width={28} height={78} rx={6} opacity={0.55} />
        <rect x={148} y={36} width={28} height={138} rx={6} />
      </g>
    </>
  ),
  tabular: (
    <>
      <path d="M100 38 52 100M100 38l48 62M52 100l-26 62M52 100l26 62M148 100l-26 62M148 100l26 62" fill="none" strokeWidth={6} />
      <g stroke="none">
        <circle cx={100} cy={34} r={22} />
        <circle cx={52} cy={100} r={17} />
        <circle cx={148} cy={100} r={17} />
        {[26, 78, 122, 174].map((x) => <rect key={x} x={x - 14} y={150} width={28} height={28} rx={7} />)}
      </g>
    </>
  ),
  deep: (
    <>
      <path d={WIRES} fill="none" strokeWidth={3} opacity={0.7} />
      <g stroke="none">{LAYERS.flatMap(([x, ys]) => ys.map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r={15} />))}</g>
    </>
  ),
  practice: (
    <>
      <circle cx={100} cy={112} r={70} fill="none" strokeWidth={10} />
      <path d="M100 42V20M80 16h40M152 60l12-12" fill="none" strokeWidth={10} />
      <path d="M100 112V54a58 58 0 0 1 58 58z" stroke="none" opacity={0.75} />
      <circle cx={100} cy={112} r={9} stroke="none" />
    </>
  ),
};

export function CourseArt({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg className={`course-art ${className}`} viewBox="0 0 200 200" fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ART[id] ?? ART.data}
    </svg>
  );
}

import { COURSES } from "@/data/courses";
import { ALL_LESSONS, statusOf, type ProgressMap } from "@/lib/content";

/**
 * เส้นทางขึ้นเขาไปวันคัดเลือก: 1 จุดบนสันเขา = 1 บท (สีตามคอร์ส, เขียว = เรียนจบ, เหลือง = บทที่ควรเรียนต่อ)
 * วาดเลยขอบซ้ายขวาออกไป เพื่อให้ภูเขาเต็มความกว้างของแผงที่ครอบอยู่
 */
type Size = { w: number; h: number; x0: number; x1: number; low: number; high: number; r: number; labels: boolean };
const WIDE: Size = { w: 1160, h: 310, x0: 24, x1: 1090, low: 186, high: 58, r: 13, labels: true };
const NARROW: Size = { w: 360, h: 170, x0: 14, x1: 332, low: 108, high: 50, r: 8, labels: false };
const BLEED = 1000;

const n1 = (n: number) => Math.round(n * 10) / 10;
const smooth = (t: number) => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };

function ridge(s: Size, x: number) {
  const t = (x - s.x0) / (s.x1 - s.x0);
  const up = t <= 1 ? Math.max(0, t) ** 1.4 : 1 - 0.7 * smooth((t - 1) / 0.45);
  const wave = Math.sin(t * 12.5) * (s.low - s.high) * 0.1 * (1 - smooth((t - 0.8) / 0.2));
  return s.low - (s.low - s.high) * up + wave;
}
const line = (from: number, to: number, y: (x: number) => number) => {
  const pts: string[] = [];
  for (let x = from; x < to; x += 8) pts.push(`${n1(x)} ${n1(y(x))}`);
  pts.push(`${n1(to)} ${n1(y(to))}`);
  return pts.join("L");
};

/** พื้นหลังภูเขา 3 ชั้น (ไกล → ใกล้) */
function Hills({ s }: { s: Size }) {
  const area = (y: (x: number) => number) => `M${-BLEED} ${s.h + 2}L${line(-BLEED, s.w + BLEED, y)}L${s.w + BLEED} ${s.h + 2}Z`;
  const amp = s.low - s.high;
  const far = (x: number) => s.low - amp * (0.62 + 0.42 * Math.sin(x / (amp * 1.7) + 1) + 0.16 * Math.sin(x / (amp * 0.7)));
  const mid = (x: number) => s.low - amp * (0.3 + 0.3 * Math.sin(x / (amp * 2.3) + 3.4) + 0.08 * Math.sin(x / (amp * 0.8)));
  return (
    <>
      <path className="hill-far" d={area(far)} />
      <path className="hill-mid" d={area(mid)} />
      <path className="hill-near" d={area((x) => ridge(s, x))} />
    </>
  );
}

/** ภูเขาอย่างเดียว ใช้เป็นพื้นหลังแถบหัวหน้าเพจ */
export function HeroHills() {
  return <svg className="route hero-hills" viewBox={`0 0 ${WIDE.w} ${WIDE.h}`} aria-hidden="true"><Hills s={WIDE} /></svg>;
}

function Mountain({ s, prog, current, className }: { s: Size; prog: ProgressMap; current?: string; className: string }) {
  const last = s.x1 - (s.labels ? 70 : 26);
  const gap = s.labels ? 26 : 5; // เว้นช่วงระหว่างคอร์ส
  const step = (last - s.x0 - gap * (COURSES.length - 1)) / (ALL_LESSONS.length - 1);
  const nodes = ALL_LESSONS.map((l, i) => {
    const x = s.x0 + i * step + COURSES.indexOf(l.course) * gap;
    return { l, x, y: ridge(s, x), st: statusOf(prog[l.id]) };
  });
  const top = ridge(s, s.x1);
  const pole = s.labels ? 50 : 32;
  return (
    <svg className={`route ${className}`} viewBox={`0 0 ${s.w} ${s.h}`} aria-hidden="true">
      <Hills s={s} />
      <path className="trail" d={`M${line(s.x0, s.x1, (x) => ridge(s, x))}`} strokeWidth={s.r / 2.6} />
      <path d={`M${s.x1} ${n1(top)}v${-pole}`} stroke="#fff" strokeWidth={s.r / 3} strokeLinecap="round" />
      <path className="flag" d={`M${s.x1} ${n1(top - pole)}l${pole * 0.72} ${pole * 0.22}l${-pole * 0.72} ${pole * 0.22}z`} />
      {nodes.map(({ l, x, y, st }) => (
        <g key={l.id} data-course={l.course.id} transform={`translate(${n1(x)} ${n1(y)})`}>
          {l.id === current && <circle className="stop-halo" r={s.r * 1.75} />}
          <circle className={`stop is-${st}${l.id === current ? " is-current" : ""}`} r={s.r} strokeWidth={s.r / 3.2} />
          {st === "done" && <path d="M-5 .5-1.5 4 5.5-3.5" transform={`scale(${s.r / 13})`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />}
        </g>
      ))}
      {s.labels && COURSES.map((c) => {
        const own = nodes.filter((p) => p.l.course.id === c.id);
        const one = own.length === 1;
        return <text key={c.id} className="stop-label" x={n1(own[0].x - (one ? 0 : s.r))} y={n1(Math.max(...own.map((p) => p.y)) + 42)} textAnchor={one ? "middle" : "start"}>{c.name}</text>;
      })}
    </svg>
  );
}

export function RouteMap({ prog, current, narrowOnly }: { prog: ProgressMap; current?: string; narrowOnly?: boolean }) {
  return (
    <div className={`route-box${narrowOnly ? " is-narrow" : ""}`}>
      {!narrowOnly && <Mountain s={WIDE} prog={prog} current={current} className="route-wide" />}
      <Mountain s={NARROW} prog={prog} current={current} className="route-narrow" />
    </div>
  );
}

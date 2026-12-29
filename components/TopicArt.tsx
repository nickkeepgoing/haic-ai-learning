import type { TopicId } from "@/data/courses";

/** ปกหัวข้อ วาดจากจุดทั้งหมด: จุดที่กระจายอยู่รอบ ๆ รวมตัวเป็นรูปที่สื่อเนื้อหา */
type Kind = "a" | "b" | "faint";
type Dot = [x: number, y: number, r: number, kind?: Kind];
type Art = { dots: Dot[]; lines?: [number, number, number, number][] };
const W = 320;
const H = 200;

/** สุ่มแบบคงที่ เพื่อให้เซิร์ฟเวอร์กับเบราว์เซอร์วาดเหมือนกัน */
function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}
const along = (x1: number, y1: number, x2: number, y2: number, n: number, r: number, kind?: Kind): Dot[] =>
  Array.from({ length: n }, (_, i) => [x1 + ((x2 - x1) * i) / (n - 1), y1 + ((y2 - y1) * i) / (n - 1), r, kind]);

/** จุดจาง ๆ รอบรูป ไม่ทับจุดหลัก */
function scatter(main: Dot[], seed: number, n: number): Dot[] {
  const rand = rng(seed);
  const out: Dot[] = [];
  for (let i = 0; i < n * 6 && out.length < n; i++) {
    const x = 8 + rand() * (W - 16);
    const y = 8 + rand() * (H - 16);
    if ([...main, ...out].every(([a, b, r]) => Math.hypot(a - x, b - y) > r + 11)) out.push([x, y, 1.6 + rand() * 1.8, "faint"]);
  }
  return out;
}

function python(): Art {
  const dots: Dot[] = [];
  for (const o of [0, 13]) {
    dots.push(...along(112 - o, 46, 58 - o, 100, 7, 5), ...along(67 - o, 109, 112 - o, 154, 6, 5));
    dots.push(...along(208 + o, 46, 262 + o, 100, 7, 5), ...along(253 + o, 109, 208 + o, 154, 6, 5));
  }
  dots.push(...along(178, 42, 142, 158, 10, 5, "b"));
  return { dots };
}
function data(): Art {
  const dots: Dot[] = [];
  const size = [5, 8, 4, 7, 6, 9, 5, 7, 4, 8];
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 8; c++) dots.push([62 + c * 28, 34 + r * 27, r === 0 ? 9 : size[(r * 3 + c * 7) % 10], r === 0 || c === 5 ? "b" : "a"]);
  return { dots };
}
function ml(): Art {
  const rand = rng(77);
  const dots: Dot[] = [];
  const cluster = (cx: number, cy: number, kind: Kind) => {
    for (let i = 0, k = 0; i < 600 && k < 26; i++) {
      const a = rand() * Math.PI * 2;
      const d = Math.sqrt(rand());
      const p: Dot = [cx + Math.cos(a) * d * 76, cy + Math.sin(a) * d * 54, 5.5, kind];
      if (dots.every(([x, y]) => Math.hypot(x - p[0], y - p[1]) > 14.5)) k = dots.push(p) && k + 1;
    }
  };
  cluster(92, 72, "a");
  cluster(230, 130, "b");
  dots.push(...along(112, 188, 208, 12, 18, 2.6));
  return { dots };
}
function kaggle(): Art {
  return { dots: [17, 13, 10, 7, 4].flatMap((n, row) => along(38, 36 + row * 32, 38 + (n - 1) * 15, 36 + row * 32, n, 6, row === 0 ? "b" : "a")) };
}
function deep(): Art {
  const layers = [3, 5, 5, 2].map((n, i) => Array.from({ length: n }, (_, k): Dot => [50 + i * 73, 100 + (k - (n - 1) / 2) * 36, i === 3 ? 13 : 9, i === 3 ? "b" : "a"]));
  const lines = layers.slice(1).flatMap((to, i) => layers[i].flatMap((p) => to.map((q): [number, number, number, number] => [p[0], p[1], q[0], q[1]])));
  return { dots: layers.flat(), lines };
}
// ภาพพิกเซลรูปแมว: ตัวเลขคือความเข้ม
const CAT = ["0300000000030", "0330000000330", "0323000003230", "0322333332230", "3222222222223", "3221122211223", "3221122211223", "3222222222223", "3222221222223", "0322211122230", "0032222222300", "0003333333000"];
function apply(): Art {
  return { dots: CAT.flatMap((row, y) => [...row].flatMap((v, x): Dot[] => (v === "0" ? [] : [[70 + x * 15, 17 + y * 15, [0, 2.4, 5, 6.9][+v], v === "3" ? "b" : "a"]]))) };
}
function mock(): Art {
  const dots: Dot[] = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2 - Math.PI / 2;
    return [160 + Math.cos(a) * 82, 100 + Math.sin(a) * 82, i % 3 ? 4 : 7, i <= 12 ? "b" : "a"]; // 4 ชั่วโมง = 12 จุดแรก
  });
  dots.push(...along(160, 100, 160, 46, 5, 5), ...along(170, 106, 196, 121, 3, 5));
  return { dots };
}

const DRAW: Record<TopicId, () => Art> = { python, data, ml, kaggle, deep, apply, mock };
const TONE: Record<TopicId, "violet" | "ink" | "pale"> = { python: "violet", data: "ink", ml: "pale", kaggle: "violet", deep: "ink", apply: "pale", mock: "violet" };
const round = (n: number) => Math.round(n * 10) / 10;

const CACHE = new Map<TopicId, Art>();
function artOf(id: TopicId) {
  let art = CACHE.get(id);
  if (!art) {
    const main = DRAW[id]();
    art = { lines: main.lines, dots: [...main.dots, ...scatter(main.dots, id.length * 97 + id.charCodeAt(0), id === "deep" ? 14 : 34)] };
    CACHE.set(id, art);
  }
  return art;
}

/** whole = เห็นรูปครบเสมอเมื่อกรอบไม่ใช่ 16:10 (ส่วนที่เหลือเป็นสีพื้น) */
export function TopicArt({ id, tone = TONE[id], whole }: { id: TopicId; tone?: "violet" | "ink" | "pale"; whole?: boolean }) {
  const { dots, lines } = artOf(id);
  return (
    <svg className={`art art-${tone}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio={`xMidYMid ${whole ? "meet" : "slice"}`} aria-hidden="true">
      {lines?.map((l, i) => <line key={i} x1={round(l[0])} y1={round(l[1])} x2={round(l[2])} y2={round(l[3])} />)}
      {dots.map(([x, y, r, k = "a"], i) => <circle key={i} className={`k-${k}`} cx={round(x)} cy={round(y)} r={round(r)} />)}
    </svg>
  );
}

import "server-only";
import { Redis } from "@upstash/redis";
import fs from "node:fs";
import path from "node:path";

/**
 * คำสั่งฐานข้อมูลที่แอปใช้ (ชุดเล็ก ๆ ของ Redis)
 * - production: Upstash Redis (ต้องตั้ง KV_REST_API_URL / KV_REST_API_TOKEN)
 * - เครื่องตัวเอง (npm run dev) ถ้าไม่ได้ตั้ง Upstash: เก็บลงไฟล์ .data/dev-db.json
 */
export interface DB {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, opts?: { ex?: number; nx?: boolean }): Promise<boolean>;
  del(key: string): Promise<void>;
  incr(key: string, exSeconds: number): Promise<number>;
  hget(key: string, field: string): Promise<string | null>;
  hset(key: string, values: Record<string, string>): Promise<void>;
  hgetall(key: string): Promise<Record<string, string>>;
  hdel(key: string, field: string): Promise<void>;
  sadd(key: string, member: string): Promise<void>;
  smembers(key: string): Promise<string[]>;
}

/* ---------- Upstash ---------- */
function upstash(url: string, token: string): DB {
  const r = new Redis({ url, token, automaticDeserialization: false });
  return {
    get: (k) => r.get<string>(k),
    async set(k, v, o) {
      const opts = o?.ex && o?.nx ? { ex: o.ex, nx: true as const } : o?.ex ? { ex: o.ex } : o?.nx ? { nx: true as const } : undefined;
      const res = opts ? await r.set(k, v, opts) : await r.set(k, v);
      return res === "OK";
    },
    del: async (k) => void (await r.del(k)),
    async incr(k, ex) {
      const p = r.pipeline();
      p.incr(k);
      p.expire(k, ex, "NX");
      const [n] = (await p.exec()) as [number, unknown];
      return n;
    },
    hget: (k, f) => r.hget<string>(k, f),
    hset: async (k, v) => void (await r.hset(k, v)),
    async hgetall(k) {
      // automaticDeserialization: false ทำให้ Upstash คืน [field, value, field, value, ...] แทน object
      const res = (await r.hgetall(k)) as unknown as string[] | Record<string, string> | null;
      if (!Array.isArray(res)) return res ?? {};
      const out: Record<string, string> = {};
      for (let i = 0; i < res.length; i += 2) out[res[i]] = res[i + 1];
      return out;
    },
    hdel: async (k, f) => void (await r.hdel(k, f)),
    sadd: async (k, m) => void (await r.sadd(k, m)),
    smembers: (k) => r.smembers(k),
  };
}

/* ---------- ไฟล์ในเครื่อง (สำหรับพัฒนาเท่านั้น) ---------- */
type Entry = { s?: string; h?: Record<string, string>; m?: string[]; exp?: number };
function fileDb(): DB {
  const file = path.join(process.cwd(), ".data", "dev-db.json");
  const load = (): Record<string, Entry> => {
    try {
      const all = JSON.parse(fs.readFileSync(file, "utf8")) as Record<string, Entry>;
      const now = Date.now();
      for (const k of Object.keys(all)) if (all[k].exp && all[k].exp! < now) delete all[k];
      return all;
    } catch {
      return {};
    }
  };
  const save = (all: Record<string, Entry>) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file + ".tmp", JSON.stringify(all));
    fs.renameSync(file + ".tmp", file);
  };
  const tx = <T,>(fn: (all: Record<string, Entry>) => T): T => {
    const all = load();
    const out = fn(all);
    save(all);
    return out;
  };
  return {
    get: async (k) => load()[k]?.s ?? null,
    set: async (k, v, o) =>
      tx((all) => {
        if (o?.nx && all[k]) return false;
        all[k] = { s: v, exp: o?.ex ? Date.now() + o.ex * 1000 : undefined };
        return true;
      }),
    del: async (k) => tx((all) => void delete all[k]),
    incr: async (k, ex) =>
      tx((all) => {
        const e = all[k] ?? { s: "0", exp: Date.now() + ex * 1000 };
        e.s = String(Number(e.s ?? 0) + 1);
        all[k] = e;
        return Number(e.s);
      }),
    hget: async (k, f) => load()[k]?.h?.[f] ?? null,
    hset: async (k, v) => tx((all) => void (all[k] = { ...all[k], h: { ...all[k]?.h, ...v } })),
    hgetall: async (k) => ({ ...load()[k]?.h }),
    hdel: async (k, f) => tx((all) => void delete all[k]?.h?.[f]),
    sadd: async (k, m) =>
      tx((all) => {
        const set = new Set(all[k]?.m ?? []);
        set.add(m);
        all[k] = { ...all[k], m: [...set] };
      }),
    smembers: async (k) => load()[k]?.m ?? [],
  };
}

let instance: DB | null = null;
export function db(): DB {
  if (instance) return instance;
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) instance = upstash(url, token);
  else if (process.env.NODE_ENV !== "production" || process.env.ALLOW_FILE_DB === "1") instance = fileDb();
  else throw new Error("ยังไม่ได้ตั้งค่า Upstash Redis (KV_REST_API_URL / KV_REST_API_TOKEN)");
  return instance;
}

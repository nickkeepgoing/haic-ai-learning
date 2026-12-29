import "server-only";
import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual, randomUUID } from "node:crypto";
import { promisify } from "node:util";
import { cookies, headers } from "next/headers";
import { db } from "@/lib/db";
import type { Level } from "@/data/courses";

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number, opts: object) => Promise<Buffer>;

export const SESSION_COOKIE = "haic_session";
const SESSION_DAYS = 30;
const MAX_FAILS = 5; // ใส่ PIN ผิดได้กี่ครั้งต่อบัญชี
const LOCK_SECONDS = 15 * 60; // ล็อกกี่นาทีหลังผิดครบ
const IP_MAX = 30; // พยายามได้กี่ครั้งต่อ IP ใน 15 นาที

export type User = {
  id: string;
  teamId: string;
  nick: string;
  level: Level;
  createdAt: number;
  lastLesson?: string;
  lastActive?: number;
};

/* ---------- ทีม ---------- */
const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const teamCodes = () =>
  (process.env.TEAM_CODES ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

/** คืน teamId (แฮชของรหัสทีม) ถ้ารหัสถูก */
export function teamIdFor(code: string): string | null {
  const input = Buffer.from(sha(code.trim()));
  let match: string | null = null;
  for (const c of teamCodes()) {
    if (timingSafeEqual(input, Buffer.from(sha(c)))) match = sha("team:" + c).slice(0, 24);
  }
  return match;
}

/* ---------- PIN ---------- */
const N = 16384;
export async function hashPin(pin: string) {
  const salt = randomBytes(16);
  const key = await scrypt(pin, salt, 32, { N, r: 8, p: 1 });
  return `scrypt$${N}$${salt.toString("base64")}$${key.toString("base64")}`;
}
export async function verifyPin(pin: string, stored: string) {
  const [, n, salt, key] = stored.split("$");
  const expect = Buffer.from(key, "base64");
  const got = await scrypt(pin, Buffer.from(salt, "base64"), expect.length, { N: Number(n), r: 8, p: 1 });
  return timingSafeEqual(got, expect);
}
const DUMMY_HASH = `scrypt$${N}$${Buffer.alloc(16).toString("base64")}$${Buffer.alloc(32).toString("base64")}`;

export const normNick = (s: string) => s.normalize("NFC").trim().replace(/\s+/g, " ");
export const validNick = (s: string) => s.length >= 1 && s.length <= 20 && !/[<>\u0000-\u001f]/.test(s);
export const validPin = (s: string) => /^\d{6}$/.test(s);

/* ---------- ผู้ใช้ ---------- */
const nickKey = (teamId: string, nick: string) => `nick:${teamId}:${sha(nick.toLowerCase())}`;

function toUser(h: Record<string, string>): User | null {
  if (!h.id) return null;
  return {
    id: h.id,
    teamId: h.teamId,
    nick: h.nick,
    level: (Number(h.level) || 0) as Level,
    createdAt: Number(h.createdAt),
    lastLesson: h.lastLesson || undefined,
    lastActive: h.lastActive ? Number(h.lastActive) : undefined,
  };
}
export async function getUser(id: string) {
  return toUser(await db().hgetall(`user:${id}`));
}

export async function createUser(teamId: string, nick: string, pin: string, level: Level) {
  const id = randomUUID();
  const ok = await db().set(nickKey(teamId, nick), id, { nx: true });
  if (!ok) return null; // ชื่อเล่นนี้มีในทีมแล้ว
  await db().hset(`user:${id}`, {
    id,
    teamId,
    nick,
    level: String(level),
    pin: await hashPin(pin),
    createdAt: String(Date.now()),
  });
  await db().sadd(`team:${teamId}`, id);
  return id;
}

/* ---------- จำกัดจำนวนครั้ง ---------- */
export async function clientIp() {
  const h = await headers();
  return (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "local").trim();
}
export async function ipLimited(action: string) {
  const n = await db().incr(`rl:ip:${action}:${sha(await clientIp())}`, LOCK_SECONDS);
  return n > IP_MAX;
}

export type LoginResult = { ok: true; userId: string } | { ok: false; reason: "invalid" | "locked"; left?: number };

export async function checkLogin(teamId: string, nick: string, pin: string): Promise<LoginResult> {
  const failKey = `rl:fail:${teamId}:${sha(nick.toLowerCase())}`;
  // นับก่อนตรวจ PIN เพื่อไม่ให้ยิงหลายคำขอพร้อมกันแล้วหลุดตัวนับ (ใส่ถูกแล้วล้างตัวนับ)
  const n = await db().incr(failKey, LOCK_SECONDS);
  if (n > MAX_FAILS) return { ok: false, reason: "locked" };
  const id = await db().get(nickKey(teamId, nick));
  const stored = id ? await db().hget(`user:${id}`, "pin") : null;
  // ตรวจ PIN เสมอ แม้ไม่มีผู้ใช้ เพื่อไม่ให้เดาได้จากเวลาตอบกลับ
  const good = await verifyPin(pin, stored ?? DUMMY_HASH);
  if (id && stored && good) {
    await db().del(failKey);
    return { ok: true, userId: id };
  }
  return n >= MAX_FAILS ? { ok: false, reason: "locked" } : { ok: false, reason: "invalid", left: MAX_FAILS - n };
}

/* ---------- session ---------- */
export async function startSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  await db().set(`sess:${sha(token)}`, userId, { ex: SESSION_DAYS * 86400 });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db().del(`sess:${sha(token)}`);
  jar.delete(SESSION_COOKIE);
}

/** ผู้ใช้จาก session cookie (ตรวจที่เซิร์ฟเวอร์ทุกครั้ง) */
export async function currentUser(): Promise<User | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || token.length > 100) return null;
  const id = await db().get(`sess:${sha(token)}`);
  return id ? getUser(id) : null;
}

/** กันคำขอจากเว็บอื่น (CSRF): Origin ต้องเป็นโดเมนเดียวกัน */
export async function sameOrigin() {
  const h = await headers();
  const origin = h.get("origin");
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "ecc_admin_session";
export const DEFAULT_ADMIN_PASSCODE = "ecc2026";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

function secret() {
  return process.env.ADMIN_SECRET || "ecc-local-development-secret";
}

export function getAdminPasscode() {
  return process.env.ADMIN_PASSCODE || DEFAULT_ADMIN_PASSCODE;
}

export function usingDemoPasscode() {
  return !process.env.ADMIN_PASSCODE;
}

function sign(value: string) {
  return crypto.createHmac("sha256", secret()).update(value).digest("base64url");
}

export function createSessionToken() {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = `admin.${expiresAt}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expiresRaw, signature] = parts;
  if (role !== "admin") return false;
  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) return false;
  const expected = sign(`${role}.${expiresRaw}`);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifySessionToken(store.get(ADMIN_COOKIE)?.value);
}

export function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export const SESSION_MAX_AGE_SECONDS = SESSION_TTL_MS / 1000;

import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "uniway_admin_session";
const ENV_LOCAL_PATH = path.join(process.cwd(), ".env.local");
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

interface AdminAuthConfig {
  username: string;
  passwordHash: string;
  sessionSecret: string;
  tokenVersion: string;
}

interface SessionPayload {
  sub: string;
  v: string;
  iat: number;
  exp: number;
}

interface RateLimitRecord {
  failures: number;
  lockedUntil: number;
  lastAttempt: number;
}

const globalForAuth = globalThis as unknown as {
  __uniwayAdminRateLimit?: Map<string, RateLimitRecord>;
};

function getRateLimitMap(): Map<string, RateLimitRecord> {
  if (!globalForAuth.__uniwayAdminRateLimit) {
    globalForAuth.__uniwayAdminRateLimit = new Map();
  }
  return globalForAuth.__uniwayAdminRateLimit;
}

function parseEnvContent(raw: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    result[key] = val;
  }
  return result;
}

async function readServerEnvConfig(): Promise<AdminAuthConfig | null> {
  let fileVars: Record<string, string> = {};
  try {
    const raw = await fs.readFile(ENV_LOCAL_PATH, "utf8");
    fileVars = parseEnvContent(raw);
  } catch {
    fileVars = {};
  }

  const username = fileVars.ADMIN_USERNAME || process.env.ADMIN_USERNAME || "uniway-admin";
  const passwordHash = fileVars.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD_HASH || "";
  const sessionSecret = fileVars.ADMIN_SESSION_SECRET || process.env.ADMIN_SESSION_SECRET || "";
  const tokenVersion = fileVars.ADMIN_TOKEN_VERSION || process.env.ADMIN_TOKEN_VERSION || "1";

  if (!passwordHash || !sessionSecret) {
    return null;
  }

  return { username, passwordHash, sessionSecret, tokenVersion };
}

export async function isAdminConfigured(): Promise<boolean> {
  const cfg = await readServerEnvConfig();
  return Boolean(cfg);
}

export function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, Buffer.from(salt, "hex"), 64, {
    N: 16384,
    r: 8,
    p: 1,
  });
  return `scrypt$${salt}$${derived.toString("hex")}`;
}

export function verifyPasswordScrypt(password: string, storedHash: string): boolean {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }
  const [, saltHex, hashHex] = parts;
  if (!saltHex || !hashHex) return false;

  try {
    const saltBuf = Buffer.from(saltHex, "hex");
    const expectedBuf = Buffer.from(hashHex, "hex");
    const derivedBuf = crypto.scryptSync(password, saltBuf, expectedBuf.length, {
      N: 16384,
      r: 8,
      p: 1,
    });
    if (derivedBuf.length !== expectedBuf.length) return false;
    return crypto.timingSafeEqual(derivedBuf, expectedBuf);
  } catch {
    return false;
  }
}

function constantTimeStringEqual(a: string, b: string): boolean {
  const aHash = crypto.createHash("sha256").update(a).digest();
  const bHash = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(aHash, bHash);
}

function signSessionToken(payload: SessionPayload, secret: string): string {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", Buffer.from(secret, "hex"))
    .update(body)
    .digest("base64url");
  return `${body}.${sig}`;
}

function verifySessionToken(token: string, cfg: AdminAuthConfig): SessionPayload | null {
  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0) return null;
  const body = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!body || !sig) return null;

  try {
    const expectedSig = crypto
      .createHmac("sha256", Buffer.from(cfg.sessionSecret, "hex"))
      .update(body)
      .digest();
    const receivedSig = Buffer.from(sig, "base64url");
    if (expectedSig.length !== receivedSig.length) return null;
    if (!crypto.timingSafeEqual(expectedSig, receivedSig)) return null;

    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;
    const now = Math.floor(Date.now() / 1000);
    if (!payload || typeof payload.exp !== "number" || payload.exp <= now) return null;
    if (!constantTimeStringEqual(payload.v || "", cfg.tokenVersion)) return null;
    if (!constantTimeStringEqual(payload.sub || "", cfg.username)) return null;
    return payload;
  } catch {
    return null;
  }
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip")?.trim() || "local";
}

export function checkLoginRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const map = getRateLimitMap();
  const rec = map.get(ip);
  const now = Date.now();
  if (!rec) return { allowed: true };
  if (rec.lockedUntil > now) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((rec.lockedUntil - now) / 1000),
    };
  }
  if (now - rec.lastAttempt > LOCKOUT_MS) {
    map.delete(ip);
  }
  return { allowed: true };
}

export function recordFailedLogin(ip: string): void {
  const map = getRateLimitMap();
  const now = Date.now();
  const prev = map.get(ip);
  const failures = (prev && now - prev.lastAttempt <= LOCKOUT_MS ? prev.failures : 0) + 1;
  const lockedUntil = failures >= MAX_FAILED_ATTEMPTS ? now + LOCKOUT_MS : 0;
  map.set(ip, { failures, lockedUntil, lastAttempt: now });
}

export function clearFailedLogins(ip: string): void {
  getRateLimitMap().delete(ip);
}

export async function authenticateAdminCredentials(
  username: string,
  password: string
): Promise<{ ok: boolean; sessionToken?: string; username?: string }> {
  const cfg = await readServerEnvConfig();
  if (!cfg) return { ok: false };

  const userMatch = constantTimeStringEqual(username.trim(), cfg.username);
  const passMatch = verifyPasswordScrypt(password, cfg.passwordHash);

  if (!userMatch || !passMatch) {
    return { ok: false };
  }

  const now = Math.floor(Date.now() / 1000);
  const token = signSessionToken(
    {
      sub: cfg.username,
      v: cfg.tokenVersion,
      iat: now,
      exp: now + SESSION_TTL_SECONDS,
    },
    cfg.sessionSecret
  );

  return { ok: true, sessionToken: token, username: cfg.username };
}

export async function getAdminSession(): Promise<{ authenticated: boolean; username?: string }> {
  const cfg = await readServerEnvConfig();
  if (!cfg) return { authenticated: false };

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return { authenticated: false };

  const payload = verifySessionToken(token, cfg);
  if (!payload) return { authenticated: false };
  return { authenticated: true, username: payload.sub };
}

export async function requireAdminSession(): Promise<{ username: string } | null> {
  const session = await getAdminSession();
  if (!session.authenticated || !session.username) {
    return null;
  }
  return { username: session.username };
}

export async function updateAdminPassword(
  currentPassword: string,
  newPassword: string,
  nextUsername?: string
): Promise<{ ok: boolean; error?: string; sessionToken?: string; username?: string }> {
  const cfg = await readServerEnvConfig();
  if (!cfg) {
    return { ok: false, error: "Admin authentication is not initialized on server." };
  }

  if (!verifyPasswordScrypt(currentPassword, cfg.passwordHash)) {
    return { ok: false, error: "Current password is incorrect." };
  }

  if (newPassword.length < 10) {
    return { ok: false, error: "New password must be at least 10 characters long." };
  }

  if (currentPassword === newPassword) {
    return { ok: false, error: "New password must be different from your current password." };
  }

  let existingRaw = "";
  try {
    existingRaw = await fs.readFile(ENV_LOCAL_PATH, "utf8");
  } catch {
    existingRaw = "";
  }

  const parsed = parseEnvContent(existingRaw);
  const finalUsername = nextUsername?.trim() || cfg.username;
  const newHash = hashPasswordScrypt(newPassword);
  const nextVersion = String((Number(cfg.tokenVersion) || 1) + 1);
  const secret = cfg.sessionSecret;

  parsed.ADMIN_USERNAME = finalUsername;
  parsed.ADMIN_PASSWORD_HASH = newHash;
  parsed.ADMIN_SESSION_SECRET = secret;
  parsed.ADMIN_TOKEN_VERSION = nextVersion;

  process.env.ADMIN_USERNAME = finalUsername;
  process.env.ADMIN_PASSWORD_HASH = newHash;
  process.env.ADMIN_SESSION_SECRET = secret;
  process.env.ADMIN_TOKEN_VERSION = nextVersion;

  const lines = [
    "# Uniway Travel — Server-Only Admin Authentication (NEVER commit or expose to client)",
  ];
  for (const [k, v] of Object.entries(parsed)) {
    lines.push(`${k}="${v.replace(/"/g, '\\"')}"`);
  }

  const tmpPath = `${ENV_LOCAL_PATH}.tmp`;
  await fs.writeFile(tmpPath, lines.join("\n") + "\n", {
    encoding: "utf8",
    mode: 0o600,
  });
  await fs.rename(tmpPath, ENV_LOCAL_PATH);

  const now = Math.floor(Date.now() / 1000);
  const sessionToken = signSessionToken(
    {
      sub: finalUsername,
      v: nextVersion,
      iat: now,
      exp: now + SESSION_TTL_SECONDS,
    },
    secret
  );

  return { ok: true, sessionToken, username: finalUsername };
}

export function buildSessionCookieOptions(req: Request) {
  const proto = req.headers.get("x-forwarded-proto") || "";
  const isHttps = proto === "https" || req.url.startsWith("https://");
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
    secure: process.env.NODE_ENV === "production" && isHttps,
  };
}

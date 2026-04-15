import type { NextRequest } from "next/server";

export const ADMIN_SESSION_COOKIE = "admin_session";
const ADMIN_SESSION_DURATION_SECONDS = 60 * 60 * 12;

const encoder = new TextEncoder();

function getSecret() {
  return process.env.ADMIN_SESSION_SECRET ?? "";
}

async function createSignature(message: string) {
  const secret = getSecret();

  if (!secret) {
    throw new Error("Missing ADMIN_SESSION_SECRET environment variable.");
  }

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(message));

  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function createAdminSessionToken() {
  const expiresAt = Date.now() + ADMIN_SESSION_DURATION_SECONDS * 1000;
  const signature = await createSignature(`${ADMIN_SESSION_COOKIE}:${expiresAt}`);
  return `${expiresAt}.${signature}`;
}

export async function hasValidAdminSession(token?: string | null) {
  if (!token) {
    return false;
  }

  const [expiresAtRaw, signature] = token.split(".");
  const expiresAt = Number(expiresAtRaw);

  if (!expiresAtRaw || !signature || Number.isNaN(expiresAt) || expiresAt < Date.now()) {
    return false;
  }

  const expectedSignature = await createSignature(`${ADMIN_SESSION_COOKIE}:${expiresAt}`);
  return signature === expectedSignature;
}

export function getAdminCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_SESSION_DURATION_SECONDS
  };
}

export async function isAdminRequest(request: NextRequest) {
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  return hasValidAdminSession(token);
}

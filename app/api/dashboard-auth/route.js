import { NextResponse } from "next/server";
import { checkPassword, sessionToken, DASHBOARD_COOKIE } from "../../../src/lib/dashboard-auth";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;
// Best-effort in-memory brute-force throttle. Resets on server restart / cold
// start and isn't shared across serverless instances, but it stops the trivial
// case of an unlimited-attempts online password guess against this endpoint.
const loginAttempts = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now - entry.firstAttempt > RATE_LIMIT_WINDOW_MS) {
    loginAttempts.set(ip, { count: 1, firstAttempt: now });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX_ATTEMPTS;
}

// "x-forwarded-for" kan indeholde en kæde af IP'er, hvor klienten selv kan
// sætte/forfalske de FØRSTE led (fx "X-Forwarded-For: <hvad som helst>") —
// en reverse proxy (Vercel inklusive) TILFØJER normalt den rigtige klient-IP
// til SIDST i kæden, så split(",")[0] ville læse angriberens eget, forfalskede
// felt og dermed gøre rate-limiten virkningsløs. "x-real-ip" sættes direkte af
// Vercels edge-netværk og kan ikke overskrives af klienten — bruges derfor
// først; det sidste led i x-forwarded-for er det næstbedste (og korrekte)
// fallback, hvis x-real-ip undtagelsesvis mangler.
function getClientIp(request) {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const chain = request.headers.get("x-forwarded-for");
  if (chain) {
    const parts = chain.split(",").map((p) => p.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return "unknown";
}

export async function POST(request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "too-many-attempts" }, { status: 429 });
  }

  const { password } = await request.json().catch(() => ({}));

  if (!checkPassword(password)) {
    return NextResponse.json({ ok: false, error: "wrong-password" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(DASHBOARD_COOKIE, sessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(DASHBOARD_COOKIE);
  return res;
}

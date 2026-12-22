import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  authenticateAdminCredentials,
  buildSessionCookieOptions,
  checkLoginRateLimit,
  clearFailedLogins,
  getAdminSession,
  getClientIp,
  isAdminConfigured,
  recordFailedLogin,
} from "@/lib/admin-auth";

export async function GET() {
  const configured = await isAdminConfigured();
  const session = await getAdminSession();
  return NextResponse.json(
    {
      authenticated: session.authenticated,
      username: session.authenticated ? session.username : undefined,
      configured,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, private",
        "X-Robots-Tag": "noindex, nofollow, noarchive",
      },
    }
  );
}

export async function POST(req: Request) {
  const configured = await isAdminConfigured();
  if (!configured) {
    return NextResponse.json(
      { ok: false, error: "Server authentication is not configured." },
      { status: 503 }
    );
  }

  const ip = getClientIp(req);
  const limit = checkLoginRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many failed login attempts. Try again in ${Math.ceil((limit.retryAfterSec || 60) / 60)} minute(s).`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSec || 900),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  try {
    const body = (await req.json()) as { username?: string; password?: string };
    const username = String(body.username || "");
    const password = String(body.password || "");

    if (!username || !password) {
      recordFailedLogin(ip);
      return NextResponse.json(
        { ok: false, error: "Username and password are required." },
        { status: 400 }
      );
    }

    const auth = await authenticateAdminCredentials(username, password);
    if (!auth.ok || !auth.sessionToken) {
      recordFailedLogin(ip);
      return NextResponse.json(
        { ok: false, error: "Invalid credentials." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    clearFailedLogins(ip);
    const res = NextResponse.json(
      { ok: true, username: auth.username },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, private",
        },
      }
    );
    const cookieOpts = buildSessionCookieOptions(req);
    res.cookies.set(cookieOpts.name, auth.sessionToken, {
      httpOnly: cookieOpts.httpOnly,
      sameSite: cookieOpts.sameSite,
      path: cookieOpts.path,
      maxAge: cookieOpts.maxAge,
      secure: cookieOpts.secure,
    });
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "Authentication failed." }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  const res = NextResponse.json(
    { ok: true },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
  const cookieOpts = buildSessionCookieOptions(req);
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: cookieOpts.sameSite,
    path: "/",
    maxAge: 0,
    secure: cookieOpts.secure,
  });
  return res;
}

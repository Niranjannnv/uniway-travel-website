import { NextResponse } from "next/server";
import {
  buildSessionCookieOptions,
  requireAdminSession,
  updateAdminPassword,
} from "@/lib/admin-auth";

export async function POST(req: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      currentPassword?: string;
      newPassword?: string;
      newUsername?: string;
    };

    const result = await updateAdminPassword(
      String(body.currentPassword || ""),
      String(body.newPassword || ""),
      typeof body.newUsername === "string" && body.newUsername.trim().length >= 3
        ? body.newUsername.trim()
        : undefined
    );

    if (!result.ok || !result.sessionToken) {
      return NextResponse.json(
        { ok: false, error: result.error || "Unable to update password." },
        { status: 400 }
      );
    }

    const res = NextResponse.json(
      { ok: true, username: result.username },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
    const cookieOpts = buildSessionCookieOptions(req);
    res.cookies.set(cookieOpts.name, result.sessionToken, {
      httpOnly: cookieOpts.httpOnly,
      sameSite: cookieOpts.sameSite,
      path: cookieOpts.path,
      maxAge: cookieOpts.maxAge,
      secure: cookieOpts.secure,
    });
    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to rotate admin credentials." },
      { status: 500 }
    );
  }
}

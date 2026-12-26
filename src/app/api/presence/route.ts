import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";

const VISITOR_TTL_MS = 45_000;

interface VisitorEntry {
  lastSeen: number;
  path: string;
}

const globalForPresence = globalThis as unknown as {
  __uniwayPresence?: Map<string, VisitorEntry>;
};

function getPresenceMap(): Map<string, VisitorEntry> {
  if (!globalForPresence.__uniwayPresence) {
    globalForPresence.__uniwayPresence = new Map();
  }
  return globalForPresence.__uniwayPresence;
}

function pruneExpired(map: Map<string, VisitorEntry>, now: number) {
  for (const [key, entry] of map.entries()) {
    if (now - entry.lastSeen > VISITOR_TTL_MS) {
      map.delete(key);
    }
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { id?: unknown; path?: unknown };
    const id = typeof body?.id === "string" ? body.id.trim().slice(0, 64) : "";
    const pagePath =
      typeof body?.path === "string" ? body.path.trim().slice(0, 120) : "/";

    if (!id) {
      return NextResponse.json(
        { ok: false, error: "Missing visitor id" },
        { status: 400 }
      );
    }

    const now = Date.now();
    const map = getPresenceMap();
    pruneExpired(map, now);
    map.set(id, { lastSeen: now, path: pagePath || "/" });

    return NextResponse.json({ ok: true, onlineCount: map.size });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  const now = Date.now();
  const map = getPresenceMap();
  pruneExpired(map, now);

  const pages: Record<string, number> = {};
  for (const entry of map.values()) {
    pages[entry.path] = (pages[entry.path] || 0) + 1;
  }

  return NextResponse.json({
    ok: true,
    onlineCount: map.size,
    pages,
    updatedAt: new Date(now).toISOString(),
  });
}

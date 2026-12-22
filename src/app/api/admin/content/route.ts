import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/admin-auth";
import { getCmsData, saveCmsData } from "@/lib/cms";
import { SiteCmsData } from "@/lib/site-schema";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const data = await getCmsData();
  return NextResponse.json(
    { ok: true, data },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, private",
      },
    }
  );
}

export async function PUT(req: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<SiteCmsData>;
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Invalid payload." }, { status: 400 });
    }

    const current = await getCmsData();
    const merged: Partial<SiteCmsData> = {
      ...current,
      ...body,
    };

    const saved = await saveCmsData(merged);

    try {
      revalidatePath("/", "layout");
      revalidatePath("/about/");
      revalidatePath("/destinations/");
      revalidatePath("/contact/");
      revalidatePath("/dubaidmc/");
      revalidatePath("/sitemap.xml");
    } catch {
      // Ignore revalidate errors during non-standard runtimes
    }

    return NextResponse.json(
      { ok: true, data: saved, updatedAt: new Date().toISOString() },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to save website content." },
      { status: 500 }
    );
  }
}

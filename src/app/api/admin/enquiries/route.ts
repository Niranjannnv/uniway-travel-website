import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { deleteEnquiryItem, getEnquiries, updateEnquiryItem } from "@/lib/cms";
import { CustomerEnquiry } from "@/lib/site-schema";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const enquiries = await getEnquiries();
  return NextResponse.json(
    { ok: true, enquiries },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}

export async function PATCH(req: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      id?: string;
      status?: CustomerEnquiry["status"];
      adminNotes?: string;
    };
    if (!body.id) {
      return NextResponse.json({ ok: false, error: "Enquiry ID is required." }, { status: 400 });
    }
    const validStatuses = ["new", "contacted", "quoted", "archived"];
    if (body.status && !validStatuses.includes(body.status)) {
      return NextResponse.json({ ok: false, error: "Invalid status." }, { status: 400 });
    }

    const updated = await updateEnquiryItem(body.id, {
      status: body.status,
      adminNotes: body.adminNotes,
    });
    if (!updated) {
      return NextResponse.json({ ok: false, error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, enquiry: updated }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to update enquiry." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id") || "";
    if (!id) {
      return NextResponse.json({ ok: false, error: "Enquiry ID is required." }, { status: 400 });
    }
    const deleted = await deleteEnquiryItem(id);
    if (!deleted) {
      return NextResponse.json({ ok: false, error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to delete enquiry." }, { status: 500 });
  }
}

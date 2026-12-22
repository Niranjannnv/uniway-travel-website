import { NextResponse } from "next/server";
import { createEnquiry } from "@/lib/cms";
import { getClientIp } from "@/lib/admin-auth";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 10;

const globalForEnq = globalThis as unknown as {
  __uniwayEnqRate?: Map<string, number[]>;
};

function checkPublicEnquiryRate(ip: string): boolean {
  if (!globalForEnq.__uniwayEnqRate) {
    globalForEnq.__uniwayEnqRate = new Map();
  }
  const now = Date.now();
  const prev = (globalForEnq.__uniwayEnqRate.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (prev.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    globalForEnq.__uniwayEnqRate.set(ip, prev);
    return false;
  }
  prev.push(now);
  globalForEnq.__uniwayEnqRate.set(ip, prev);
  return true;
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    if (!checkPublicEnquiryRate(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many submissions. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = (await req.json()) as {
      source?: "contact" | "dubaidmc";
      fullName?: string;
      email?: string;
      phoneNumber?: string;
      cityOrType?: string;
      message?: string;
      companyWebsite?: string; // honeypot
    };

    if (body.companyWebsite && body.companyWebsite.trim().length > 0) {
      return NextResponse.json({ ok: true, id: "ignored" }, { status: 201 });
    }

    const source = body.source === "dubaidmc" ? "dubaidmc" : "contact";
    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim();
    const phoneNumber = String(body.phoneNumber || "").trim();
    const message = String(body.message || "").trim();
    const cityOrType = String(body.cityOrType || "").trim();

    if (!fullName || !phoneNumber || !message) {
      return NextResponse.json(
        { ok: false, error: "Name, phone number, and trip details are required." },
        { status: 400 }
      );
    }

    if (source === "contact" && (!email || !/\S+@\S+\.\S+/.test(email))) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const created = await createEnquiry({
      source,
      fullName,
      email: email || "WhatsApp / Phone Enquiry",
      phoneNumber,
      cityOrType: cityOrType || undefined,
      message,
    });

    return NextResponse.json(
      { ok: true, id: created.id, createdAt: created.createdAt },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to submit enquiry right now." },
      { status: 500 }
    );
  }
}

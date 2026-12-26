import { NextResponse } from "next/server";
import { createEnquiry, getCmsData } from "@/lib/cms";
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

async function notifyOwnerOnWhatsApp(payload: {
  id: string;
  source: "contact" | "dubaidmc";
  fullName: string;
  email: string;
  phoneNumber: string;
  cityOrType?: string;
  message: string;
  createdAt: string;
}) {
  const callmebotKey = process.env.CALLMEBOT_API_KEY?.trim();
  const cloudToken = process.env.WHATSAPP_CLOUD_TOKEN?.trim();
  const cloudPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const cloudTemplate = process.env.WHATSAPP_TEMPLATE_NAME?.trim();
  const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL?.trim();

  if (!callmebotKey && !(cloudToken && cloudPhoneId) && !webhookUrl) {
    return;
  }

  let notifyPhone = (process.env.WHATSAPP_NOTIFY_PHONE || "").replace(/\D/g, "");
  if (!notifyPhone) {
    const cms = await getCmsData();
    notifyPhone = cms.siteSettings.whatsappNumber.replace(/\D/g, "");
  }
  if (!notifyPhone) return;

  const lines = [
    `*New Uniway Travel Enquiry* (${payload.source === "dubaidmc" ? "Dubai & UAE" : "Contact Desk"})`,
    `Name: ${payload.fullName}`,
    `Phone: ${payload.phoneNumber}`,
    `Email: ${payload.email}`,
    ...(payload.cityOrType ? [`Route/Type: ${payload.cityOrType}`] : []),
    `Details: ${payload.message}`,
  ];
  const formattedText = lines.join("\n");

  const tasks: Promise<unknown>[] = [];

  if (callmebotKey) {
    const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
      notifyPhone
    )}&text=${encodeURIComponent(formattedText)}&apikey=${encodeURIComponent(callmebotKey)}`;
    tasks.push(fetch(url, { signal: AbortSignal.timeout(6000) }));
  }

  if (cloudToken && cloudPhoneId) {
    const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(cloudPhoneId)}/messages`;
    const body = cloudTemplate
      ? {
          messaging_product: "whatsapp",
          to: notifyPhone,
          type: "template",
          template: {
            name: cloudTemplate,
            language: { code: cloudTemplate === "hello_world" ? "en_US" : "en" },
            ...(cloudTemplate === "hello_world"
              ? {}
              : {
                  components: [
                    {
                      type: "body",
                      parameters: [
                        { type: "text", text: payload.fullName },
                        { type: "text", text: payload.phoneNumber },
                        { type: "text", text: payload.email },
                        { type: "text", text: payload.message.slice(0, 900) },
                      ],
                    },
                  ],
                }),
          },
        }
      : {
          messaging_product: "whatsapp",
          to: notifyPhone,
          type: "text",
          text: { body: formattedText },
        };

    tasks.push(
      fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cloudToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(6000),
      })
    );
  }

  if (webhookUrl) {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.WHATSAPP_WEBHOOK_SECRET?.trim()) {
      headers["x-webhook-secret"] = process.env.WHATSAPP_WEBHOOK_SECRET.trim();
    }
    tasks.push(
      fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          toPhone: notifyPhone,
          formattedText,
          enquiry: payload,
        }),
        signal: AbortSignal.timeout(6000),
      })
    );
  }

  await Promise.allSettled(tasks);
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

    // Fire-and-forget server-side WhatsApp notification (customer does not need WhatsApp)
    notifyOwnerOnWhatsApp({
      id: created.id,
      source,
      fullName,
      email: email || "WhatsApp / Phone Enquiry",
      phoneNumber,
      cityOrType: cityOrType || undefined,
      message,
      createdAt: created.createdAt,
    }).catch(() => {});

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

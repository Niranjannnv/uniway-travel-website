import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB
const PUBLIC_IMAGES_DIR = path.join(process.cwd(), "public", "images");
const UPLOADS_DIR = path.join(PUBLIC_IMAGES_DIR, "uploads");

function detectImageExt(buf: Buffer): "jpg" | "png" | "webp" | null {
  if (buf.length < 12) return null;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return "png";
  }
  // WEBP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }
  return null;
}

async function listImagesRecursive(dir: string, prefix = "/images"): Promise<string[]> {
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const files: string[] = [];
  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    const rel = `${prefix}/${entry.name}`;
    if (entry.isDirectory()) {
      const sub = await listImagesRecursive(full, rel);
      files.push(...sub);
    } else if (/\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
      files.push(rel);
    }
  }
  return files;
}

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const images = await listImagesRecursive(PUBLIC_IMAGES_DIR, "/images");
  images.sort();
  return NextResponse.json(
    { ok: true, images },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ ok: false, error: "No image file provided." }, { status: 400 });
    }

    if (file.size === 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Image must be under 8 MB." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buf = Buffer.from(arrayBuffer);
    const ext = detectImageExt(buf);
    if (!ext) {
      return NextResponse.json(
        { ok: false, error: "Only valid JPG, PNG, or WEBP images are allowed." },
        { status: 400 }
      );
    }

    const baseSlug = (file.name || "uniway-media")
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 36);

    const filename = `${baseSlug || "media"}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOADS_DIR, filename), buf);

    return NextResponse.json(
      { ok: true, url: `/images/uploads/${filename}` },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Upload failed." }, { status: 500 });
  }
}

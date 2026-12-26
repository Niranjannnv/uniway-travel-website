import { NextRequest, NextResponse } from "next/server";
import { mkdir, readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { requireAdminSession } from "@/lib/admin-auth";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const PUBLIC_IMAGES_DIR = path.join(PUBLIC_DIR, "images");
const PUBLIC_VIDEOS_DIR = path.join(PUBLIC_DIR, "videos");
const UPLOAD_IMAGES_DIR = path.join(PUBLIC_IMAGES_DIR, "uploads");
const UPLOAD_VIDEOS_DIR = path.join(PUBLIC_VIDEOS_DIR, "uploads");

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_VIDEO_BYTES = 50 * 1024 * 1024;

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const VIDEO_EXTS = new Set([".mp4", ".webm"]);

function detectImageExt(buf: Buffer): ".jpg" | ".png" | ".webp" | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return ".jpg";
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return ".png";
  }
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return ".webp";
  }
  return null;
}

function detectVideoExt(buf: Buffer): ".mp4" | ".webm" | null {
  if (buf.length < 12) return null;
  // MP4 / ISO Base Media file: "ftyp" box at offset 4..8
  if (buf.subarray(4, 8).toString("ascii") === "ftyp") {
    return ".mp4";
  }
  // WebM / Matroska EBML header: 0x1A 0x45 0xDF 0xA3
  if (
    buf[0] === 0x1a &&
    buf[1] === 0x45 &&
    buf[2] === 0xdf &&
    buf[3] === 0xa3
  ) {
    return ".webm";
  }
  return null;
}

async function listMediaRecursive(
  dir: string,
  baseUrl: string,
  allowedExts: Set<string>
): Promise<string[]> {
  let results: string[] = [];
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;
      const fullPath = path.join(dir, entry.name);
      const urlPath = `${baseUrl}/${entry.name}`;
      if (entry.isDirectory()) {
        results = results.concat(
          await listMediaRecursive(fullPath, urlPath, allowedExts)
        );
      } else if (allowedExts.has(path.extname(entry.name).toLowerCase())) {
        results.push(urlPath);
      }
    }
  } catch {
    return results;
  }
  return results.sort();
}

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  const [images, videos] = await Promise.all([
    listMediaRecursive(PUBLIC_IMAGES_DIR, "/images", IMAGE_EXTS),
    listMediaRecursive(PUBLIC_VIDEOS_DIR, "/videos", VIDEO_EXTS),
  ]);

  return NextResponse.json({
    ok: true,
    images,
    videos,
    media: [...images, ...videos],
  });
}

export async function POST(req: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "No file provided" },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const imageExt = detectImageExt(buffer);
    const videoExt = imageExt ? null : detectVideoExt(buffer);

    if (!imageExt && !videoExt) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unsupported file format. Allowed: JPG, PNG, WEBP images or MP4, WEBM videos.",
        },
        { status: 400 }
      );
    }

    if (imageExt && buffer.length > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Image must be 8 MB or smaller." },
        { status: 400 }
      );
    }

    if (videoExt && buffer.length > MAX_VIDEO_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Video must be 50 MB or smaller." },
        { status: 400 }
      );
    }

    const rawBase = path
      .basename(file.name || "asset", path.extname(file.name || ""))
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40);

    const ext = imageExt ?? videoExt!;
    const kind = imageExt ? "image" : "video";
    const targetDir = imageExt ? UPLOAD_IMAGES_DIR : UPLOAD_VIDEOS_DIR;
    const urlPrefix = imageExt ? "/images/uploads" : "/videos/uploads";

    const safeName = `${rawBase || "asset"}-${crypto
      .randomBytes(4)
      .toString("hex")}${ext}`;

    await mkdir(targetDir, { recursive: true });
    await writeFile(path.join(targetDir, safeName), buffer);

    return NextResponse.json({
      ok: true,
      kind,
      url: `${urlPrefix}/${safeName}`,
    });
  } catch (err) {
    console.error("[admin/upload] Upload error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to upload media file." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as { url?: unknown };
    const url = typeof body?.url === "string" ? body.url.trim() : "";

    const isImageUpload = url.startsWith("/images/uploads/");
    const isVideoUpload = url.startsWith("/videos/uploads/");

    if (!isImageUpload && !isVideoUpload) {
      return NextResponse.json(
        {
          ok: false,
          error: "Only user-uploaded files in /uploads/ can be deleted.",
        },
        { status: 400 }
      );
    }

    const allowedRoot = path.resolve(
      isImageUpload ? UPLOAD_IMAGES_DIR : UPLOAD_VIDEOS_DIR
    );
    const relative = url.replace(/^\/+/, "");
    const resolvedTarget = path.resolve(PUBLIC_DIR, relative);

    if (!resolvedTarget.startsWith(`${allowedRoot}${path.sep}`)) {
      return NextResponse.json(
        { ok: false, error: "Invalid file path." },
        { status: 400 }
      );
    }

    await unlink(resolvedTarget);
    return NextResponse.json({ ok: true, deleted: url });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not delete file (it may not exist)." },
      { status: 404 }
    );
  }
}

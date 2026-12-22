import crypto from "crypto";
import fs from "fs/promises";
import path from "path";

const ENV_PATH = path.join(process.cwd(), ".env.local");

function parseEnvFile(raw) {
  const map = new Map();
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    map.set(key, val);
  }
  return map;
}

function hashPasswordScrypt(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, Buffer.from(salt, "hex"), 64, {
    N: 16384,
    r: 8,
    p: 1,
  });
  return `scrypt$${salt}$${derived.toString("hex")}`;
}

async function main() {
  const args = process.argv.slice(2);
  let username = "uniway-admin";
  let password = "";

  if (args.includes("--generate")) {
    const userIdx = args.indexOf("--username");
    if (userIdx !== -1 && args[userIdx + 1]) {
      username = args[userIdx + 1].trim();
    }
    password = `Uw-${crypto.randomBytes(9).toString("base64url")}`;
  } else {
    if (args.length === 1) {
      password = args[0];
    } else if (args.length >= 2) {
      username = args[0].trim();
      password = args[1];
    }
  }

  if (!password || password.length < 10) {
    console.error(
      "Usage:\n  node scripts/set-admin-password.mjs <username> <password-min-10-chars>\n  node scripts/set-admin-password.mjs --generate [--username uniway-admin]"
    );
    process.exit(1);
  }

  let existingRaw = "";
  try {
    existingRaw = await fs.readFile(ENV_PATH, "utf8");
  } catch {
    existingRaw = "";
  }

  const envMap = parseEnvFile(existingRaw);
  const passwordHash = hashPasswordScrypt(password);
  const sessionSecret =
    envMap.get("ADMIN_SESSION_SECRET") || crypto.randomBytes(48).toString("hex");
  const prevVersion = Number(envMap.get("ADMIN_TOKEN_VERSION") || "0");
  const nextVersion = Number.isFinite(prevVersion) ? String(prevVersion + 1) : "1";

  envMap.set("ADMIN_USERNAME", username);
  envMap.set("ADMIN_PASSWORD_HASH", passwordHash);
  envMap.set("ADMIN_SESSION_SECRET", sessionSecret);
  envMap.set("ADMIN_TOKEN_VERSION", nextVersion);

  const lines = [
    "# Uniway Travel — Server-Only Admin Authentication (NEVER commit or expose to client)",
  ];
  for (const [k, v] of envMap.entries()) {
    lines.push(`${k}="${v.replace(/"/g, '\\"')}"`);
  }

  await fs.writeFile(ENV_PATH, lines.join("\n") + "\n", {
    encoding: "utf8",
    mode: 0o600,
  });

  console.log("Admin credentials updated securely in .env.local (salted scrypt hash only).");
  console.log(`ADMIN_USERNAME=${username}`);
  if (args.includes("--generate")) {
    console.log(`INITIAL_GENERATED_PASSWORD=${password}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

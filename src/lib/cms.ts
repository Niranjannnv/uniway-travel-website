import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import seedData from "@/data/uniwaytravel-data.json";
import { CustomerEnquiry, SiteCmsData, normalizeCmsData } from "@/lib/site-schema";

const DATA_PATH = path.join(process.cwd(), "src", "data", "uniwaytravel-data.json");
const BACKUP_PATH = path.join(process.cwd(), "src", "data", "uniwaytravel-data.bak.json");
const ENQUIRIES_PATH = path.join(process.cwd(), "src", "data", "enquiries.json");

let writeChain: Promise<void> = Promise.resolve();

async function enqueueWrite(task: () => Promise<void>): Promise<void> {
  const next = writeChain.then(task, task);
  writeChain = next.catch(() => {});
  return next;
}

export async function getCmsData(): Promise<SiteCmsData> {
  try {
    const raw = await fs.readFile(DATA_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteCmsData>;
    return normalizeCmsData(parsed);
  } catch {
    return normalizeCmsData(seedData as Partial<SiteCmsData>);
  }
}

export async function saveCmsData(nextData: Partial<SiteCmsData>): Promise<SiteCmsData> {
  const normalized = normalizeCmsData(nextData);
  const serialized = JSON.stringify(normalized, null, 2) + "\n";

  await enqueueWrite(async () => {
    try {
      const prev = await fs.readFile(DATA_PATH, "utf8");
      await fs.writeFile(BACKUP_PATH, prev, "utf8");
    } catch {
      // no previous backup required on first write
    }

    const tmpPath = path.join(process.cwd(), "src", "data", `uniwaytravel-data.${Date.now()}.tmp.json`);
    await fs.writeFile(tmpPath, serialized, "utf8");
    await fs.rename(tmpPath, DATA_PATH);
  });

  return normalized;
}

export async function getEnquiries(): Promise<CustomerEnquiry[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_PATH, "utf8");
    const list = JSON.parse(raw) as CustomerEnquiry[];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

async function saveEnquiriesList(list: CustomerEnquiry[]): Promise<void> {
  const serialized = JSON.stringify(list, null, 2) + "\n";
  await enqueueWrite(async () => {
    const tmpPath = path.join(process.cwd(), "src", "data", `enquiries.${Date.now()}.tmp.json`);
    await fs.writeFile(tmpPath, serialized, "utf8");
    await fs.rename(tmpPath, ENQUIRIES_PATH);
  });
}

export async function createEnquiry(input: {
  source: "contact" | "dubaidmc";
  fullName: string;
  email: string;
  phoneNumber: string;
  cityOrType?: string;
  message: string;
}): Promise<CustomerEnquiry> {
  const list = await getEnquiries();
  const entry: CustomerEnquiry = {
    id: `ENQ-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`,
    createdAt: new Date().toISOString(),
    source: input.source,
    fullName: input.fullName.trim().slice(0, 140),
    email: input.email.trim().slice(0, 160),
    phoneNumber: input.phoneNumber.trim().slice(0, 40),
    cityOrType: input.cityOrType?.trim().slice(0, 120),
    message: input.message.trim().slice(0, 2500),
    status: "new",
    adminNotes: "",
  };
  const updated = [entry, ...list].slice(0, 1000);
  await saveEnquiriesList(updated);
  return entry;
}

export async function updateEnquiryItem(
  id: string,
  patch: { status?: CustomerEnquiry["status"]; adminNotes?: string }
): Promise<CustomerEnquiry | null> {
  const list = await getEnquiries();
  let updatedItem: CustomerEnquiry | null = null;
  const nextList = list.map((item) => {
    if (item.id !== id) return item;
    updatedItem = {
      ...item,
      status: patch.status ?? item.status,
      adminNotes: typeof patch.adminNotes === "string" ? patch.adminNotes.slice(0, 1000) : item.adminNotes,
    };
    return updatedItem;
  });
  if (!updatedItem) return null;
  await saveEnquiriesList(nextList);
  return updatedItem;
}

export async function deleteEnquiryItem(id: string): Promise<boolean> {
  const list = await getEnquiries();
  const filtered = list.filter((item) => item.id !== id);
  if (filtered.length === list.length) return false;
  await saveEnquiriesList(filtered);
  return true;
}

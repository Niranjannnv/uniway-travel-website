import type { MetadataRoute } from "next";
import { getCmsData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getCmsData();
  const baseUrl = "https://www.uniwaytravel.in";
  const lastModified = new Date();

  const packageEntries: MetadataRoute.Sitemap = data.uniwaytravel_packages
    .filter((pkg) => pkg.published !== false)
    .map((pkg) => ({
      url: `${baseUrl}/packages/${pkg.id}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/about/`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/destinations/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/packages/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...packageEntries,
    { url: `${baseUrl}/dubaidmc/`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact/`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/privacy/`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/terms/`, lastModified, changeFrequency: "monthly", priority: 0.4 },
  ];
}

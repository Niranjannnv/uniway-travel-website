import type { Metadata } from "next";
import { getCmsData } from "@/lib/cms";
import { PackagesCatalogClient } from "@/components/PackagesCatalogClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsData();
  const seo = cms.uniwaytravel_seo.find((s) => s.page === "packages");
  return {
    title: seo?.title || "Holiday Packages & Custom Tour Itineraries | Uniway Travel",
    description:
      seo?.description ||
      "Explore sample India, Thailand, Dubai, Maldives, and Bali holiday packages tailored to your dates and budget. Request a free quote from Uniway Travel.",
    alternates: {
      canonical: "https://www.uniwaytravel.in/packages/",
    },
    robots: seo && seo.indexable === false ? { index: false, follow: false } : undefined,
  };
}

export default function PackagesPage() {
  return <PackagesCatalogClient />;
}

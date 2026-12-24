import type { Metadata } from "next";
import { getCmsData } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsData();
  const seo = cms.uniwaytravel_seo.find((s) => s.page === "destinations");
  return {
    title:
      seo?.title ||
      "Destinations We Serve | India, Dubai, Thailand, Vietnam & More | Uniway Travel",
    description:
      seo?.description ||
      "Explore Uniway Travel destinations across all tourist places in India alongside Thailand, Dubai & UAE, Vietnam, Maldives, Indonesia, Malaysia, Singapore, Nepal and Sri Lanka.",
    alternates: {
      canonical: "https://www.uniwaytravel.in/destinations/",
    },
    robots: seo && seo.indexable === false ? { index: false, follow: false } : undefined,
  };
}

export default function DestinationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

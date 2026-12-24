import type { Metadata } from "next";
import { getCmsData } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsData();
  const seo = cms.uniwaytravel_seo.find((s) => s.page === "about");
  return {
    title: seo?.title || "About Uniway Travel | Bespoke Holidays Worldwide & Kerala Hub",
    description:
      seo?.description ||
      "Discover Uniway Travel's 20+ year journey crafting customised holidays across India and international destinations from our Kerala office.",
    alternates: {
      canonical: "https://www.uniwaytravel.in/about/",
    },
    robots: seo && seo.indexable === false ? { index: false, follow: false } : undefined,
  };
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

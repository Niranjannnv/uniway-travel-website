import type { Metadata } from "next";
import { getCmsData } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsData();
  const seo = cms.uniwaytravel_seo.find((s) => s.page === "contact");
  return {
    title: seo?.title || "Contact Uniway Travel | Free Holiday Quotes | +91 97452 52952",
    description:
      seo?.description ||
      "Call or WhatsApp Uniway Travel in Kerala on +91 97452 52952 or send an online enquiry for customised India and international holiday packages.",
    alternates: {
      canonical: "https://www.uniwaytravel.in/contact/",
    },
    robots: seo && seo.indexable === false ? { index: false, follow: false } : undefined,
  };
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

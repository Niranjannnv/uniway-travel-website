import type { Metadata } from "next";
import { HeroSection, OurStorySection } from "@/components/home/HeroAndStory";
import {
  DestinationsShowcaseSection,
  ExpertiseSection,
} from "@/components/home/DestinationsAndExpertise";
import { JourneySection } from "@/components/home/JourneyAndNetwork";
import {
  ContactCtaSection,
  TestimonialsSection,
  WhyUniwayTravelSection,
} from "@/components/home/TestimonialsWhyCta";
import { getCmsData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsData();
  const homeSeo = cms.uniwaytravel_seo.find((s) => s.page === "home");
  const title =
    homeSeo?.title ||
    "Uniway Travel | Customised Holidays Across India, Dubai, Thailand & More";
  const description =
    homeSeo?.description ||
    "Uniway Travel plans customised holidays and group tours across India, Dubai, Thailand and Vietnam. Get a free quote today.";

  return {
    title,
    description,
    alternates: {
      canonical: "https://www.uniwaytravel.in/",
    },
    openGraph: {
      title,
      description,
      url: "https://www.uniwaytravel.in/",
      siteName: "Uniway Travel",
      type: "website",
      images: [
        {
          url: "https://www.uniwaytravel.in/images/uniway-emblem.png",
          width: 512,
          height: 512,
          alt: "Uniway Travel Emblem Logo",
        },
      ],
    },
    robots: homeSeo && homeSeo.indexable === false ? { index: false, follow: false } : undefined,
  };
}

export default async function HomePage() {
  const cms = await getCmsData();
  const sameAs = cms.siteSettings.socialLinks
    .filter((s) => s.enabled && s.href)
    .map((s) => s.href);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Uniway Travel",
    url: "https://www.uniwaytravel.in/",
    logo: "https://www.uniwaytravel.in/images/uniway-emblem.png",
    telephone: cms.siteSettings.phoneDisplay,
    email: cms.siteSettings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Thalavady",
      addressLocality: "Alappuzha",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <HeroSection />
      <OurStorySection />
      <DestinationsShowcaseSection />
      <ExpertiseSection />
      <JourneySection />
      <TestimonialsSection />
      <WhyUniwayTravelSection />
      <ContactCtaSection />
    </>
  );
}

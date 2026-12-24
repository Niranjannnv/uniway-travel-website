import type { Metadata } from "next";
import {
  Inter,
  Caveat,
  JetBrains_Mono,
  Allura,
  Alex_Brush,
  Playfair_Display,
  Reenie_Beanie,
} from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";
import { SiteContentProvider } from "@/components/SiteContentContext";
import { getCmsData } from "@/lib/cms";

export const dynamic = "force-dynamic";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-allura",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-alex-brush",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const reenieBeanie = Reenie_Beanie({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-reenie-beanie",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsData();
  const homeSeo = cms.uniwaytravel_seo.find((s) => s.page === "home");
  return {
    metadataBase: new URL("https://uniwaytravel.in"),
    title:
      homeSeo?.title ||
      `${cms.siteSettings.brandName} | Curated B2C Holidays & Kerala B2B Partner`,
    description:
      homeSeo?.description ||
      "Uniway Travel crafts bespoke B2C holiday experiences and flexible group tours across India and international destinations.",
    robots: homeSeo && homeSeo.indexable === false ? { index: false, follow: false } : undefined,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cmsData = await getCmsData();

  const fontClasses = [
    inter.variable,
    caveat.variable,
    jetbrainsMono.variable,
    allura.variable,
    alexBrush.variable,
    playfair.variable,
    reenieBeanie.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontClasses} suppressHydrationWarning>
      <body style={{ backgroundColor: "#070B12", color: "#F7F5EF" }} suppressHydrationWarning>
        <SiteContentProvider initialData={cmsData}>
          <SiteShell>{children}</SiteShell>
        </SiteContentProvider>
      </body>
    </html>
  );
}

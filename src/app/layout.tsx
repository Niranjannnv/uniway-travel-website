import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";
import { SiteContentProvider } from "@/components/SiteContentContext";
import { getCmsData } from "@/lib/cms";

export const dynamic = "force-dynamic";

const inter = localFont({
  src: "./fonts/inter-latin-var.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

const caveat = localFont({
  src: "./fonts/caveat-latin-var.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-caveat",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-var.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const allura = localFont({
  src: "./fonts/allura-latin-400.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-allura",
  display: "swap",
});

const alexBrush = localFont({
  src: "./fonts/alex-brush-latin-400.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-alex-brush",
  display: "swap",
});

const playfair = localFont({
  src: [
    { path: "./fonts/playfair-latin-normal-var.woff2", weight: "400 800", style: "normal" },
    { path: "./fonts/playfair-latin-italic-var.woff2", weight: "400 800", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

const reenieBeanie = localFont({
  src: "./fonts/reenie-beanie-latin-400.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-reenie-beanie",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsData();
  const homeSeo = cms.uniwaytravel_seo.find((s) => s.page === "home");
  return {
    metadataBase: new URL("https://www.uniwaytravel.in"),
    title:
      homeSeo?.title ||
      "Uniway Travel | Customised Holidays Across India, Dubai, Thailand & More",
    description:
      homeSeo?.description ||
      "Uniway Travel plans customised holidays and group tours across India, Dubai, Thailand and Vietnam. Get a free quote today.",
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

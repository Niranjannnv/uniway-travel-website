import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Uniway Travel",
  description:
    "Review Uniway Travel's Terms of Service covering customised holiday bookings, flexible itinerary adjustments, and traveller support.",
  alternates: {
    canonical: "https://www.uniwaytravel.in/terms/",
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

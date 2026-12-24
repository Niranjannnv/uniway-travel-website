import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Uniway Travel",
  description:
    "Read Uniway Travel's Privacy Policy detailing how traveller information, booking requests, and data privacy are protected.",
  alternates: {
    canonical: "https://www.uniwaytravel.in/privacy/",
  },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

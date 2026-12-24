import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dubai & UAE Holidays | Uniway Travel",
  description:
    "Customised B2C Dubai, Abu Dhabi & UAE holiday packages, desert safaris, hotel stays, and private airport transfers planned by Uniway Travel.",
  alternates: {
    canonical: "https://www.uniwaytravel.in/dubaidmc/",
  },
};

export default function DubaiDmcLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

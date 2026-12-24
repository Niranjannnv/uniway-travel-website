import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Car,
  CheckCircle2,
  Hotel,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { getCmsData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getCmsData();
  const pkg = data.uniwaytravel_packages.find((p) => p.id === id && p.published !== false);
  if (!pkg) {
    return { title: `Package Not Found | ${data.siteSettings.brandName}` };
  }
  return {
    title: `${pkg.title} | ${data.siteSettings.brandName} Itinerary`,
    description: `${pkg.subtitle} — ${pkg.route}. Customisable dates, days, and live seasonal quotes from ${data.siteSettings.brandName}.`,
    alternates: {
      canonical: `https://www.uniwaytravel.in/packages/${pkg.id}/`,
    },
  };
}

export default async function PackageDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getCmsData();
  const pkg = data.uniwaytravel_packages.find((p) => p.id === id && p.published !== false);

  if (!pkg) {
    notFound();
  }

  const { siteSettings } = data;
  const waDigits = siteSettings.whatsappNumber.replace(/\D/g, "");
  const waText = encodeURIComponent(
    `Hello ${siteSettings.brandName}, I viewed the "${pkg.title}" sample itinerary and would like a customised plan & live seasonal quote for my travel dates.`
  );

  return (
    <div style={{ backgroundColor: "#070B12", color: "#F7F5EF", width: "100%", minHeight: "100vh", position: "relative", overflowX: "hidden" }}>
      <div className="editorial-grid-bg" />

      {/* Hero Banner */}
      <section style={{ position: "relative", minHeight: "480px", display: "flex", alignItems: "flex-end", padding: "130px 20px 48px", overflow: "hidden" }}>
        <img
          src={pkg.image}
          alt={pkg.title}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.72)" }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(7,11,18,0.3) 0%, rgba(7,11,18,0.62) 62%, #070B12 100%)",
          }}
        />

        <div style={{ position: "relative", zIndex: 2, maxWidth: "1020px", width: "100%", margin: "0 auto" }}>
          <Link
            href="/packages/"
            className="uniway-btn-glass"
            style={{ marginBottom: "24px", padding: "8px 18px 8px 14px" }}
          >
            <ArrowLeft size={15} />
            <span>Back to All Packages</span>
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "10px", flexWrap: "wrap" }}>
            <span style={{ color: "#5EEAD4", fontWeight: 700 }}>{pkg.subtitle}</span>
            <span style={{ color: "rgba(247,245,239,0.45)" }}>•</span>
            <span style={{ color: "#F3D98B" }}>{pkg.duration}</span>
          </div>

          <h1
            className="hero-stagger-1"
            style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.1rem, 5.5vw, 4rem)", color: "#FFFFFF", lineHeight: 1.12, marginBottom: "12px" }}
          >
            {pkg.title}
          </h1>
          <p className="hero-stagger-2" style={{ fontSize: "clamp(0.96rem, 1.8vw, 1.14rem)", color: "rgba(247, 245, 239, 0.88)", maxWidth: "700px", margin: 0 }}>
            {pkg.route}
          </p>
        </div>
      </section>

      {/* Main Itinerary Content */}
      <section style={{ position: "relative", zIndex: 2, maxWidth: "1020px", margin: "0 auto", padding: "32px 20px 100px", display: "flex", flexDirection: "column", gap: "36px" }}>
        {/* Flexible Rate & Customisation Banner */}
        <div
          style={{
            padding: "18px 22px",
            borderRadius: "18px",
            background: "linear-gradient(135deg, rgba(94, 234, 212, 0.12), rgba(16, 26, 42, 0.78))",
            border: "1px solid rgba(94, 234, 212, 0.32)",
            display: "flex",
            alignItems: "flex-start",
            gap: "14px",
          }}
        >
          <Sparkles size={20} style={{ color: "#5EEAD4", marginTop: "2px", flexShrink: 0 }} />
          <div style={{ fontSize: "0.92rem", lineHeight: 1.65, color: "rgba(247, 245, 239, 0.9)" }}>
            <strong style={{ color: "#5EEAD4" }}>Customisable Dates, Days &amp; Live Seasonal Rates:</strong> Every itinerary can be adjusted to your travel dates, trip duration, hotel category, and sightseeing preferences. Because hotel &amp; flight tariffs vary dynamically, live rates are shared directly upon enquiry at{" "}
            <a href={siteSettings.phoneHref} style={{ color: "#F3D98B", textDecoration: "none", fontWeight: 600 }}>{siteSettings.phoneDisplay}</a>.
          </div>
        </div>

        {/* Summary Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "16px" }}>
          <div style={{ padding: "20px", borderRadius: "18px", background: "rgba(16, 26, 42, 0.72)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#5EEAD4", textTransform: "uppercase", marginBottom: "8px" }}>
              <MapPin size={15} /> Route Covered
            </div>
            <div style={{ fontSize: "0.94rem", lineHeight: 1.55, color: "#F7F5EF" }}>{pkg.route}</div>
          </div>

          <div style={{ padding: "20px", borderRadius: "18px", background: "rgba(16, 26, 42, 0.72)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#F3D98B", textTransform: "uppercase", marginBottom: "8px" }}>
              <Car size={15} /> Transfers &amp; Transport
            </div>
            <div style={{ fontSize: "0.94rem", lineHeight: 1.55, color: "#F7F5EF" }}>{pkg.transport}</div>
          </div>

          <div style={{ padding: "20px", borderRadius: "18px", background: "rgba(16, 26, 42, 0.72)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#F3D98B", textTransform: "uppercase", marginBottom: "8px" }}>
              <Hotel size={15} /> Curated Stays
            </div>
            <div style={{ fontSize: "0.92rem", lineHeight: 1.55, color: "#F7F5EF" }}>
              {pkg.hotels.map((h) => `${h.name} (${h.city})`).join(" • ")}
            </div>
          </div>
        </div>

        {/* Sample Route Stages */}
        <div
          style={{
            borderRadius: "24px",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            background: "linear-gradient(145deg, rgba(16, 26, 42, 0.74), rgba(8, 13, 22, 0.94))",
            padding: "clamp(22px, 4vw, 36px)",
          }}
        >
          <span className="editorial-badge">
            <span className="expertise-pill-dot" />
            Sample Route Overview
          </span>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.6rem, 3.2vw, 2.3rem)", color: "#F7F5EF", marginBottom: "24px" }}>
            Detailed Itinerary Stages
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {pkg.itinerary.map((step, sIdx) => (
              <div
                key={`${step.day}-${sIdx}`}
                style={{
                  borderLeft: "2px solid rgba(243, 217, 139, 0.6)",
                  paddingLeft: "18px",
                  paddingBottom: "6px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.7rem",
                      color: "#070B12",
                      background: "linear-gradient(135deg, #F3D98B, #D4A94B)",
                      padding: "3px 10px",
                      borderRadius: "100px",
                      fontWeight: 700,
                    }}
                  >
                    {step.day}
                  </span>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.25rem", color: "#FFFFFF", margin: 0 }}>
                    {step.title}
                  </h3>
                </div>
                <div style={{ fontSize: "0.78rem", color: "#5EEAD4", marginBottom: "8px", fontFamily: "var(--font-mono)" }}>
                  {step.route}
                </div>
                <p style={{ fontSize: "0.94rem", lineHeight: 1.7, color: "rgba(247, 245, 239, 0.82)", margin: 0 }}>
                  {step.details}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Highlights & Inclusions */}
        <div
          style={{
            borderRadius: "24px",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            background: "linear-gradient(145deg, rgba(16, 26, 42, 0.74), rgba(8, 13, 22, 0.94))",
            padding: "clamp(22px, 4vw, 36px)",
          }}
        >
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "#F3D98B", marginBottom: "18px" }}>
            Stay &amp; Customisation Highlights
          </h2>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", margin: 0, padding: 0 }}>
            {pkg.inclusions.map((inc, iIdx) => (
              <li key={`${inc}-${iIdx}`} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.94rem", color: "rgba(247,245,239,0.85)", lineHeight: 1.6 }}>
                <CheckCircle2 size={16} style={{ color: "#5EEAD4", marginTop: "4px", flexShrink: 0 }} />
                <span>{inc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
          <a
            href={`https://wa.me/${waDigits}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="uniway-btn"
          >
            <span>Get Live Rate on WhatsApp</span>
            <span className="uniway-btn-orb">
              <MessageCircle size={15} />
            </span>
          </a>
          <Link href="/contact/" className="uniway-btn-glass">
            <span>Customise This Trip</span>
            <span className="uniway-btn-orb">
              <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSiteContent } from "@/components/SiteContentContext";
import { PackageCard } from "@/components/PackageCard";
import { CallIcon, WhatsAppIcon } from "@/components/BrandIcons";

export function PackagesCatalogClient() {
  const { uniwaytravel_packages, uniwaytravel_destinations, siteSettings } = useSiteContent();
  const [selectedDest, setSelectedDest] = useState("all");

  const allPackages = uniwaytravel_packages.filter((p) => p.published !== false);
  const waDigits = siteSettings.whatsappNumber.replace(/\D/g, "");

  const destOptions = useMemo(() => {
    const ids = Array.from(new Set(allPackages.map((p) => p.destinationId)));
    return [
      { id: "all", label: "All Holiday Packages" },
      ...ids.map((id) => {
        const match = uniwaytravel_destinations.find((d) => d.id === id);
        return { id, label: match?.name || id.replace(/-/g, " ") };
      }),
    ];
  }, [allPackages, uniwaytravel_destinations]);

  const filtered =
    selectedDest === "all"
      ? allPackages
      : allPackages.filter((p) => p.destinationId === selectedDest);

  return (
    <div style={{ backgroundColor: "#070B12", color: "#F7F5EF", width: "100%", minHeight: "100vh", position: "relative", overflowX: "hidden" }}>
      <div className="editorial-grid-bg" />

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "62%",
          height: "560px",
          pointerEvents: "none",
          zIndex: 1,
          overflow: "hidden",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 68%)",
          maskImage: "linear-gradient(to right, transparent 0%, black 68%)",
        }}
      >
        <img
          src="/images/destinations/maldives.jpg"
          alt="Overwater tropical resort villas — Uniway Travel Holiday Packages"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.48,
            WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
          }}
        />
      </div>

      <div style={{ position: "relative", zIndex: 3, maxWidth: "1220px", margin: "0 auto", padding: "clamp(120px, 14vw, 155px) 16px 100px" }}>
        <section style={{ marginBottom: "42px" }}>
          <span className="editorial-badge">
            <span className="expertise-pill-dot" />
            Tailor-Made &amp; Group Holiday Packages
          </span>
          <h1
            className="hero-stagger-1"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.2rem, 6vw, 4.3rem)",
              fontWeight: 500,
              lineHeight: 1.15,
              color: "#F7F5EF",
              marginBottom: "16px",
            }}
          >
            Customised
            <br />
            <span className="journey-allura-text" style={{ marginLeft: 0 }}>
              Holiday Packages
            </span>
          </h1>
          <p className="hero-stagger-2" style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.12rem)", lineHeight: 1.65, color: "rgba(247, 245, 239, 0.82)", maxWidth: "760px", fontWeight: 300 }}>
            Explore sample India, Thailand, Dubai, Maldives, and Bali tour itineraries—each tailored to your dates, group size, hotel preference, and duration. Call or WhatsApp <strong style={{ color: "#5EEAD4" }}>{siteSettings.phoneDisplay}</strong> for live seasonal rates.
          </p>
        </section>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "32px" }}>
          {destOptions.map((opt) => {
            const active = selectedDest === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedDest(opt.id)}
                style={{
                  padding: "9px 18px",
                  borderRadius: "100px",
                  border: active ? "1px solid rgba(103, 232, 249, 0.75)" : "1px solid rgba(255, 255, 255, 0.16)",
                  background: active ? "linear-gradient(135deg, rgba(94, 234, 212, 0.25), rgba(255, 255, 255, 0.16))" : "rgba(255, 255, 255, 0.05)",
                  backdropFilter: "blur(12px)",
                  color: "#FFFFFF",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  textTransform: "capitalize",
                  transition: "all 0.25s ease",
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", gap: "24px", alignItems: "stretch", marginBottom: "64px" }}>
          {filtered.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} whatsappNumber={waDigits} />
          ))}
        </div>

        <div
          style={{
            padding: "32px 24px",
            borderRadius: "24px",
            background: "linear-gradient(135deg, rgba(20, 184, 166, 0.14), rgba(16, 26, 42, 0.85))",
            border: "1px solid rgba(94, 234, 212, 0.3)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div style={{ maxWidth: "600px" }}>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.5rem, 3vw, 2.2rem)", color: "#FFFFFF", marginBottom: "8px" }}>
              Need a Custom Route Across India or Abroad?
            </h2>
            <p style={{ fontSize: "0.94rem", color: "rgba(247, 245, 239, 0.78)", margin: 0, lineHeight: 1.6 }}>
              Share your departure city, travel dates, and number of travellers—our Kerala travel specialists will build a tailored itinerary with live quotes.
            </p>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a
              href={`https://wa.me/${waDigits}?text=${encodeURIComponent("Hello Uniway Travel, I would like a free customised holiday package quote.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="uniway-btn"
            >
              <span>WhatsApp Quote</span>
              <span className="uniway-btn-orb"><WhatsAppIcon size={15} useCurrentColor /></span>
            </a>
            <Link href="/contact/" className="uniway-btn-glass">
              <span>Contact Desk</span>
              <span className="uniway-btn-orb"><ArrowRight size={15} /></span>
            </Link>
            <a href={siteSettings.phoneHref} className="uniway-btn-glass">
              <span>{siteSettings.phoneDisplay}</span>
              <span className="uniway-btn-orb"><CallIcon size={14} /></span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

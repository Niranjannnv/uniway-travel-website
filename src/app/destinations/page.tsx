"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  Hotel,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import { useSiteContent } from "@/components/SiteContentContext";
import { PackageItem } from "@/lib/site-schema";

const REGIONS = ["All", "India", "Southeast Asia", "Middle East", "Indian Ocean", "South Asia"];

const SERVICE_HIGHLIGHTS = [
  {
    key: "tours",
    title: "Curated Sightseeing",
    desc: "Custom-tailored day excursions, island hopping, and guided cultural itineraries.",
    icon: Compass,
  },
  {
    key: "hotels",
    title: "Boutique & 5-Star Stays",
    desc: "Handpicked resorts, overwater villas, heritage hotels, and family suites.",
    icon: Building2,
  },
  {
    key: "transfers",
    title: "Seamless Transfers",
    desc: "Private airport meet-and-greet, chauffeur cars, vans, coaches, and speedboats.",
    icon: Car,
  },
  {
    key: "corporate",
    title: "Kerala Office Support",
    desc: "Direct tailored holiday planning from our Kerala office for families, groups & partners.",
    icon: Users,
  },
];

function PackageCard({ pkg, whatsappNumber }: { pkg: PackageItem; whatsappNumber: string }) {
  const waText = encodeURIComponent(
    `Hello Uniway Travel, I would like a custom quote and dates for "${pkg.title}".`
  );
  const waDigits = whatsappNumber.replace(/\D/g, "");

  return (
    <div
      style={{
        borderRadius: "24px",
        border: "1px solid rgba(255, 255, 255, 0.14)",
        background: "linear-gradient(145deg, rgba(16, 26, 42, 0.78), rgba(8, 13, 22, 0.94))",
        backdropFilter: "blur(20px)",
        overflow: "hidden",
        boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 20px 50px rgba(0, 0, 0, 0.45)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "100%",
      }}
    >
      <div style={{ position: "relative", height: "215px", overflow: "hidden", flexShrink: 0 }}>
        <img
          src={pkg.image}
          alt={pkg.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(7, 11, 18, 0.92) 0%, rgba(7, 11, 18, 0.25) 55%, transparent 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "14px",
            left: "14px",
            right: "14px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "8px",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              padding: "5px 12px",
              borderRadius: "100px",
              background: "rgba(7, 11, 18, 0.75)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.24)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              letterSpacing: "0.08em",
              color: "#5EEAD4",
              textTransform: "uppercase",
            }}
          >
            {pkg.duration}
          </span>
          <span
            style={{
              padding: "5px 12px",
              borderRadius: "100px",
              background: "rgba(255, 255, 255, 0.14)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.26)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              letterSpacing: "0.06em",
              color: "#FFFFFF",
            }}
          >
            {pkg.badge}
          </span>
        </div>

        <div style={{ position: "absolute", bottom: "14px", left: "18px", right: "18px" }}>
          <div style={{ fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "#5EEAD4", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "4px" }}>
            {pkg.subtitle}
          </div>
          <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.45rem", color: "#FFFFFF", margin: 0, lineHeight: 1.2 }}>
            {pkg.title}
          </h3>
        </div>
      </div>

      <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "14px", flexGrow: 1 }}>
        <div
          style={{
            paddingBottom: "12px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: "0.76rem", fontFamily: "var(--font-mono)", color: "#F3D98B", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            {pkg.rateNote}
          </span>
          <span style={{ fontSize: "0.72rem", color: "rgba(247, 245, 239, 0.65)" }}>
            Rates vary by season &amp; dates
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.84rem", color: "rgba(247, 245, 239, 0.8)" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
            <MapPin size={15} style={{ color: "#5EEAD4", marginTop: "3px", flexShrink: 0 }} />
            <span>{pkg.route}</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
            <Car size={15} style={{ color: "#F3D98B", marginTop: "3px", flexShrink: 0 }} />
            <span>{pkg.transport}</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
            <Hotel size={15} style={{ color: "#F3D98B", marginTop: "3px", flexShrink: 0 }} />
            <span>{pkg.hotels.map((h) => `${h.name} (${h.city})`).join(" • ")}</span>
          </div>
        </div>

        <div style={{ marginTop: "auto", paddingTop: "10px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <Link
            href={`/packages/${pkg.id}/`}
            className="uniway-btn-glass"
            style={{ width: "100%", justifyContent: "space-between", padding: "9px 12px 9px 18px" }}
          >
            <span>View Sample Itinerary</span>
            <span className="uniway-btn-orb">
              <ArrowRight size={14} />
            </span>
          </Link>

          <a
            href={`https://wa.me/${waDigits}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="uniway-btn"
            style={{ width: "100%", justifyContent: "space-between", padding: "9px 12px 9px 18px" }}
          >
            <span>Request Custom Quote</span>
            <span className="uniway-btn-orb">
              <MessageCircle size={14} />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function DestinationsPage() {
  const { uniwaytravel_destinations, uniwaytravel_packages, siteSettings } = useSiteContent();
  const [regionFilter, setRegionFilter] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const allDestinations = uniwaytravel_destinations.filter((d) => d.published !== false);
  const allPackages = uniwaytravel_packages.filter((p) => p.published !== false);
  const waDigits = siteSettings.whatsappNumber.replace(/\D/g, "");

  useEffect(() => {
    document.title = `Destinations & Custom Tour Itineraries | ${siteSettings.brandName}`;

    const syncHash = () => {
      const match = window.location.hash.match(/^#destination-(.+)$/i);
      if (match) {
        const slug = match[1].toLowerCase();
        const found = allDestinations.find((d) => d.id.toLowerCase() === slug);
        if (found) {
          setSelectedId(found.id);
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
      }
      setSelectedId(null);
      if (window.location.hash === "#packages") {
        setTimeout(() => {
          document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      }
    };

    window.addEventListener("hashchange", syncHash);
    syncHash();
    return () => window.removeEventListener("hashchange", syncHash);
  }, [allDestinations.length, siteSettings.brandName]);

  const filtered =
    regionFilter === "All"
      ? allDestinations
      : allDestinations.filter((d) => d.region === regionFilter);

  const activeDest = selectedId
    ? allDestinations.find((d) => d.id.toLowerCase() === selectedId.toLowerCase())
    : null;

  const openDetail = (id: string) => {
    window.location.hash = `#destination-${id}`;
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeDetail = () => {
    history.replaceState(null, "", "/destinations/");
    setSelectedId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (activeDest) {
    const destPackages = allPackages.filter((p) => p.destinationId === activeDest.id);

    return (
      <div style={{ backgroundColor: "#070B12", color: "#F7F5EF", width: "100%", minHeight: "100vh", position: "relative", overflowX: "hidden" }}>
        {/* Hero Banner */}
        <section style={{ position: "relative", minHeight: "500px", display: "flex", alignItems: "flex-end", padding: "130px 20px 48px", overflow: "hidden" }}>
          <img
            src={activeDest.image}
            alt={activeDest.name}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.74)" }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to bottom, rgba(7,11,18,0.28) 0%, rgba(7,11,18,0.58) 65%, #070B12 100%)",
            }}
          />

          <div style={{ position: "relative", zIndex: 2, maxWidth: "1080px", width: "100%", margin: "0 auto" }}>
            <button
              type="button"
              onClick={closeDetail}
              className="uniway-btn-glass"
              style={{ marginBottom: "24px", padding: "8px 18px 8px 14px" }}
            >
              <ArrowLeft size={15} />
              <span>Back to All Destinations</span>
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "10px", flexWrap: "wrap" }}>
              <span style={{ color: "#5EEAD4", fontWeight: 700 }}>{activeDest.region}</span>
              <span style={{ color: "rgba(247,245,239,0.45)" }}>•</span>
              <span style={{ color: "#F3D98B" }}>{activeDest.rateNote}</span>
            </div>

            <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.4rem, 6vw, 4.4rem)", color: "#FFFFFF", lineHeight: 1.1, marginBottom: "12px" }}>
              {activeDest.name}
            </h1>
            <p style={{ fontSize: "clamp(0.96rem, 1.8vw, 1.16rem)", color: "rgba(247, 245, 239, 0.9)", maxWidth: "700px", margin: 0 }}>
              {activeDest.tagline}
            </p>
          </div>
        </section>

        {/* Overview, Quick Facts, Highlights & Packages */}
        <section style={{ maxWidth: "1080px", margin: "0 auto", padding: "32px 20px 100px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))", gap: "16px", marginBottom: "36px" }}>
            <div style={{ padding: "18px 20px", borderRadius: "16px", background: "rgba(16, 26, 42, 0.65)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#5EEAD4", textTransform: "uppercase", marginBottom: "6px" }}>
                <Calendar size={14} /> Best Time to Visit
              </div>
              <div style={{ fontSize: "1rem", fontWeight: 600, color: "#F7F5EF" }}>{activeDest.bestTime}</div>
            </div>
            <div style={{ padding: "18px 20px", borderRadius: "16px", background: "rgba(16, 26, 42, 0.65)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#F3D98B", textTransform: "uppercase", marginBottom: "6px" }}>
                <Clock size={14} /> Trip Duration
              </div>
              <div style={{ fontSize: "1rem", fontWeight: 600, color: "#F7F5EF" }}>{activeDest.idealDuration}</div>
            </div>
            <div style={{ padding: "18px 20px", borderRadius: "16px", background: "rgba(16, 26, 42, 0.65)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#F3D98B", textTransform: "uppercase", marginBottom: "6px" }}>
                <Sparkles size={14} /> Pricing Policy
              </div>
              <div style={{ fontSize: "1rem", fontWeight: 600, color: "#F3D98B" }}>{activeDest.rateNote}</div>
            </div>
          </div>

          <div
            style={{
              borderLeft: "2px solid #5EEAD4",
              paddingLeft: "22px",
              marginBottom: "40px",
            }}
          >
            <p style={{ fontSize: "1.02rem", lineHeight: 1.8, color: "rgba(247, 245, 239, 0.86)", margin: 0 }}>
              {activeDest.description}
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 290px), 1fr))", gap: "20px", marginBottom: "48px" }}>
            <div style={{ borderRadius: "20px", border: "1px solid rgba(255,255,255,0.12)", background: "rgba(16,26,42,0.58)", padding: "24px" }}>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.35rem", color: "#F3D98B", marginBottom: "14px" }}>
                Signature Experiences &amp; Sightseeing
              </h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", margin: 0, padding: 0 }}>
                {activeDest.highlights.map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.9rem", color: "rgba(247,245,239,0.82)", lineHeight: 1.55 }}>
                    <CheckCircle2 size={16} style={{ color: "#5EEAD4", marginTop: "3px", flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ borderRadius: "20px", border: "1px solid rgba(255,255,255,0.12)", background: "rgba(16,26,42,0.58)", padding: "24px" }}>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.35rem", color: "#5EEAD4", marginBottom: "14px" }}>
                What Uniway Includes
              </h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", margin: 0, padding: 0 }}>
                {activeDest.inclusions.map((inc) => (
                  <li key={inc} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.9rem", color: "rgba(247,245,239,0.82)", lineHeight: 1.55 }}>
                    <CheckCircle2 size={16} style={{ color: "#F3D98B", marginTop: "3px", flexShrink: 0 }} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {destPackages.length > 0 && (
            <div style={{ marginBottom: "48px" }}>
              <span className="editorial-badge">
                <span className="expertise-pill-dot" />
                Sample Customisable Itineraries
              </span>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.7rem, 3.2vw, 2.4rem)", color: "#F7F5EF", marginBottom: "24px" }}>
                {activeDest.name} Sample Plans
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "24px" }}>
                {destPackages.map((pkg) => (
                  <PackageCard key={pkg.id} pkg={pkg} whatsappNumber={waDigits} />
                ))}
              </div>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "18px", marginBottom: "44px" }}>
            {SERVICE_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.key}
                  style={{
                    borderRadius: "16px",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    background: "linear-gradient(180deg, rgba(16, 26, 42, 0.72), rgba(8, 13, 22, 0.95))",
                    padding: "22px",
                  }}
                >
                  <Icon size={20} style={{ color: "#5EEAD4", marginBottom: "14px" }} />
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", color: "#F7F5EF", marginBottom: "8px" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", lineHeight: 1.6, color: "rgba(247, 245, 239, 0.7)", margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <Link href="/contact/" className="uniway-btn">
              <span>Plan This Journey</span>
              <span className="uniway-btn-orb">
                <ArrowRight size={15} />
              </span>
            </Link>
            <a
              href={`https://wa.me/${waDigits}?text=${encodeURIComponent(`Hello Uniway Travel, I want to enquire about ${activeDest.name} custom holiday packages.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="uniway-btn-glass"
            >
              <span>WhatsApp {siteSettings.phoneDisplay}</span>
              <span className="uniway-btn-orb">
                <MessageCircle size={15} />
              </span>
            </a>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#070B12", color: "#F7F5EF", width: "100%", minHeight: "100vh", position: "relative", overflowX: "hidden" }}>
      <div className="editorial-grid-bg" />

      {/* Matching Scenic Limestone & Ocean Hero Background */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "62%",
          height: "600px",
          pointerEvents: "none",
          zIndex: 1,
          overflow: "hidden",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 68%)",
          maskImage: "linear-gradient(to right, transparent 0%, black 68%)",
        }}
      >
        <img
          src="/images/destinations_hero.jpg"
          alt="Limestone island karsts and golden coastal horizon"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.52,
            WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
          }}
        />
      </div>

      <div style={{ position: "relative", zIndex: 3, maxWidth: "1220px", margin: "0 auto", padding: "clamp(120px, 14vw, 155px) 16px 100px" }}>
        <section style={{ marginBottom: "48px" }}>
          <span className="editorial-badge">
            <span className="expertise-pill-dot" />
            All India &amp; International Destinations
          </span>
          <h1
            className="hero-stagger-1"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.2rem, 6vw, 4.4rem)",
              fontWeight: 500,
              lineHeight: 1.15,
              color: "#F7F5EF",
              marginBottom: "16px",
            }}
          >
            Our Extraordinary
            <br />
            <span className="journey-allura-text" style={{ marginLeft: 0 }}>
              Destinations &amp; Packages
            </span>
          </h1>
          <p className="hero-stagger-2" style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.14rem)", lineHeight: 1.65, color: "rgba(247, 245, 239, 0.82)", maxWidth: "760px", fontWeight: 300 }}>
            Every trip is customised around your dates, number of days, and preferences—covering all tourist destinations across India as well as Thailand, Dubai &amp; UAE, Vietnam, Maldives, Bali, Malaysia, Singapore, Nepal, and Sri Lanka. Since rates vary dynamically, call or WhatsApp <strong style={{ color: "#5EEAD4" }}>{siteSettings.phoneDisplay}</strong> for your live quote.
          </p>
        </section>

        {/* Signature Tour Packages Showcase (Uniform Cards + Dedicated Page Navigation) */}
        <section id="packages" style={{ marginBottom: "76px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "14px", marginBottom: "28px" }}>
            <div>
              <span className="editorial-badge">
                <span className="expertise-pill-dot" />
                Flexible &amp; Customisable Plans
              </span>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.75rem, 3.6vw, 2.8rem)", color: "#F7F5EF", margin: 0 }}>
                Sample Tour Itineraries
              </h2>
            </div>
            <p style={{ fontSize: "0.9rem", color: "rgba(247, 245, 239, 0.7)", maxWidth: "460px", margin: 0 }}>
              Select &ldquo;View Sample Itinerary&rdquo; on any card to view the complete route page. Days, dates, and stays adjust as needed.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", gap: "24px", alignItems: "stretch" }}>
            {allPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} whatsappNumber={waDigits} />
            ))}
          </div>
        </section>

        {/* Region Filter Pills */}
        <div style={{ marginBottom: "24px" }}>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.7rem, 3.2vw, 2.5rem)", color: "#F7F5EF", marginBottom: "18px" }}>
            Browse by Destination
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "28px" }}>
            {REGIONS.map((region) => {
              const active = regionFilter === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  style={{
                    padding: "9px 18px",
                    borderRadius: "100px",
                    border: active ? "1px solid rgba(103, 232, 249, 0.75)" : "1px solid rgba(255, 255, 255, 0.16)",
                    background: active ? "linear-gradient(135deg, rgba(94, 234, 212, 0.25), rgba(255, 255, 255, 0.16))" : "rgba(255, 255, 255, 0.05)",
                    backdropFilter: "blur(12px)",
                    color: "#FFFFFF",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    transition: "all 0.25s ease",
                  }}
                >
                  {region}
                </button>
              );
            })}
          </div>
        </div>

        {/* Destination Cards Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 310px), 1fr))", gap: "24px" }}>
          {filtered.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => openDetail(dest.id)}
              className="group hover:!border-[#5EEAD4]/60 hover:-translate-y-1.5"
              style={{
                textAlign: "left",
                borderRadius: "22px",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                background: "linear-gradient(180deg, rgba(16, 26, 42, 0.78), rgba(8, 13, 22, 0.96))",
                overflow: "hidden",
                padding: 0,
                display: "flex",
                flexDirection: "column",
                width: "100%",
                transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <div style={{ width: "100%", height: "220px", overflow: "hidden", position: "relative" }}>
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="transition-transform duration-500 group-hover:scale-105"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
                <span
                  style={{
                    position: "absolute",
                    bottom: "12px",
                    right: "12px",
                    padding: "5px 12px",
                    borderRadius: "100px",
                    background: "rgba(7, 11, 18, 0.76)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.22)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.66rem",
                    color: "#5EEAD4",
                  }}
                >
                  {dest.rateNote}
                </span>
              </div>
              <div style={{ padding: "22px", display: "flex", flexDirection: "column", gap: "10px", width: "100%", flexGrow: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5EEAD4", fontWeight: 600 }}>
                    {dest.region}
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "rgba(247,245,239,0.62)" }}>
                    Flexible Days
                  </span>
                </div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.6rem", color: "#F7F5EF", margin: 0 }}>
                  {dest.name}
                </h3>
                <p style={{ fontSize: "0.88rem", lineHeight: 1.6, color: "rgba(247, 245, 239, 0.74)", margin: 0 }}>
                  {dest.tagline}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "4px" }}>
                  {dest.highlights.slice(0, 2).map((h) => (
                    <span
                      key={h}
                      style={{
                        fontSize: "0.72rem",
                        padding: "4px 10px",
                        borderRadius: "100px",
                        background: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        color: "rgba(247, 245, 239, 0.78)",
                      }}
                    >
                      {h}
                    </span>
                  ))}
                </div>
                <span style={{ marginTop: "auto", paddingTop: "10px", fontSize: "0.78rem", fontWeight: 600, color: "#5EEAD4", letterSpacing: "0.06em" }}>
                  Explore Highlights &amp; Sample Routes →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

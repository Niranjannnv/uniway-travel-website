"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Star } from "lucide-react";
import { useSiteContent } from "@/components/SiteContentContext";

export function TestimonialsSection() {
  const { homePage, uniwaytravel_testimonials } = useSiteContent();
  const { testimonials } = homePage;
  const publishedTestimonials = uniwaytravel_testimonials.filter((t) => t.published !== false);
  const doubled = [...publishedTestimonials, ...publishedTestimonials];

  if (publishedTestimonials.length === 0) return null;

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-header-container" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 2 }}>
        <span className="editorial-badge" style={{ alignSelf: "center" }}>
          <span className="expertise-pill-dot" />
          {testimonials.badge}
        </span>
        <h2 className="editorial-heading" style={{ alignItems: "center", textAlign: "center" }}>
          <span>{testimonials.titlePrefix}</span>
          <span className="journey-allura-text" style={{ marginLeft: 0 }}>{testimonials.titleScript}</span>
        </h2>
        <p style={{ maxWidth: "600px", color: "rgba(247, 245, 239, 0.72)", marginTop: "12px", fontSize: "0.96rem", lineHeight: 1.65 }}>
          {testimonials.subtitle}
        </p>
      </div>

      <div className="testimonials-marquee-wrapper">
        <div className="testimonials-marquee-track">
          <div className="testimonials-marquee-content">
            {doubled.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="testimonial-card">
                <div style={{ display: "flex", gap: "4px" }} aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: Math.min(5, Math.max(1, item.rating || 5)) }).map((_, sIdx) => (
                    <Star key={sIdx} size={14} fill="#E6C26D" stroke="#E6C26D" />
                  ))}
                </div>
                <p style={{ fontSize: "0.92rem", lineHeight: 1.68, color: "rgba(247,245,239,0.85)", margin: 0, flexGrow: 1 }}>
                  &ldquo;{item.text}&rdquo;
                </p>
                <div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.12rem", color: "#F7F5EF" }}>{item.name}</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", letterSpacing: "0.08em", color: "#F3D98B", marginTop: "4px" }}>
                    {item.company.toUpperCase()} • {item.location.toUpperCase()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 240 120" style={{ width: "100%", height: "100%" }}>
          <circle cx="120" cy="60" r="44" fill="none" stroke="rgba(247,245,239,0.16)" strokeWidth="0.8" />
          <ellipse cx="120" cy="60" rx="22" ry="44" fill="none" stroke="rgba(247,245,239,0.12)" strokeWidth="0.7" />
          <line x1="76" y1="60" x2="164" y2="60" stroke="rgba(247,245,239,0.12)" strokeWidth="0.7" />
          <path d="M 92,65 Q 120,42 148,58" fill="none" stroke="#E6C26D" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="92" cy="65" r="3" fill="#E6C26D" />
          <circle cx="148" cy="58" r="3" fill="#14B8A6" stroke="#E6C26D" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 240 120" style={{ width: "100%", height: "100%" }}>
          <ellipse cx="120" cy="56" rx="74" ry="30" fill="none" stroke="rgba(230,194,109,0.4)" strokeWidth="0.8" strokeDasharray="3 3" />
          <circle cx="72" cy="56" r="14" fill="rgba(20,184,166,0.22)" stroke="rgba(230,194,109,0.5)" />
          <circle cx="168" cy="56" r="14" fill="rgba(20,184,166,0.22)" stroke="rgba(230,194,109,0.5)" />
          <circle cx="120" cy="56" r="12" fill="rgba(230,194,109,0.22)" stroke="#E6C26D" />
          <text x="72" y="104" textAnchor="middle" fontSize="6.8" fill="#F3D98B" fontFamily="var(--font-mono)">ALL 10 B2C</text>
          <text x="168" y="104" textAnchor="middle" fontSize="6.8" fill="#2DD4BF" fontFamily="var(--font-mono)">KERALA B2B+B2C</text>
        </svg>
      );
    case 2:
      return (
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "4px 6px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", width: "100%", fontSize: "8px", fontFamily: "var(--font-mono)", color: "rgba(247,245,239,0.6)" }}>
            <span>COK • BKK • HKT • DXB</span>
            <span style={{ color: "#2DD4BF" }}>CONCIERGE: LIVE 24/7</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", width: "100%", fontSize: "8.5px", fontFamily: "var(--font-mono)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(247,245,239,0.88)" }}>
              <span>TG 316 · COK → BKK</span><span>14:20</span><span style={{ color: "#F3D98B" }}>PRIVATE VAN READY</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(247,245,239,0.88)" }}>
              <span>EK 531 · DXB</span><span>16:55</span><span style={{ color: "#2DD4BF" }}>CHAUFFEUR ACTIVE</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(247,245,239,0.68)" }}>
              <span>NH 66 · KANYAKUMARI</span><span>05:00</span><span>45-SEATER BOARDING</span>
            </div>
          </div>
        </div>
      );
    case 3:
      return (
        <svg viewBox="0 0 240 120" style={{ width: "100%", height: "100%" }}>
          <circle cx="120" cy="60" r="42" fill="none" stroke="rgba(230,194,109,0.22)" strokeWidth="0.8" />
          <path d="M 88,72 Q 120,30 152,64" fill="none" stroke="#E6C26D" strokeWidth="1.2" />
          <circle cx="88" cy="72" r="3" fill="#E6C26D" />
          <circle cx="152" cy="64" r="3" fill="#14B8A6" stroke="#E6C26D" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 240 120" style={{ width: "100%", height: "100%" }}>
          <path d="M 60,26 Q 110,16 165,28" fill="none" stroke="#E6C26D" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M 62,84 L 74,66 H 126 L 144,84 Z" fill="none" stroke="rgba(247,245,239,0.34)" strokeWidth="1" />
          <circle cx="80" cy="86" r="6" fill="none" stroke="#E6C26D" strokeWidth="1" />
          <circle cx="126" cy="86" r="6" fill="none" stroke="#E6C26D" strokeWidth="1" />
          <rect x="158" y="64" width="18" height="24" rx="2" fill="none" stroke="rgba(45,212,191,0.4)" strokeWidth="1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 120" style={{ width: "100%", height: "100%" }}>
          <text x="64" y="46" textAnchor="middle" fill="#F7F5EF" fontSize="18" fontFamily="var(--font-heading)" fontWeight="500">20+</text>
          <text x="64" y="58" textAnchor="middle" fill="#F3D98B" fontSize="6" fontFamily="var(--font-mono)">YEARS EXPERTISE</text>
          <text x="176" y="46" textAnchor="middle" fill="#F7F5EF" fontSize="18" fontFamily="var(--font-heading)" fontWeight="500">200K+</text>
          <text x="176" y="58" textAnchor="middle" fill="#2DD4BF" fontSize="6" fontFamily="var(--font-mono)">HAPPY TRAVELLERS</text>
          <text x="120" y="92" textAnchor="middle" fill="#F7F5EF" fontSize="18" fontFamily="var(--font-heading)" fontWeight="500">10</text>
          <text x="120" y="104" textAnchor="middle" fill="#F3D98B" fontSize="6" fontFamily="var(--font-mono)">CURATED DESTINATIONS</text>
        </svg>
      );
  }
}

export function WhyUniwayTravelSection() {
  const { homePage } = useSiteContent();
  const { whySection } = homePage;
  const [activeWhyIdx, setActiveWhyIdx] = useState(0);
  const pillars = [
    whySection.cards[0] || { title: "10 Curated Destinations", desc: "" },
    whySection.cards[1] || { title: "B2C Worldwide · Kerala B2B", desc: "" },
    whySection.cards[2] || { title: "24/7 Holiday Concierge", desc: "" },
    whySection.cards[3] || { title: "Tailor-Made Itineraries", desc: "" },
    whySection.cards[4] || { title: "Seamless Ground Transfers", desc: "" },
    whySection.cards[5] || { title: "Trusted Care & Value", desc: "" },
  ];

  return (
    <section id="why" className="why-section">
      <div className="why-container" style={{ display: "flex", flexDirection: "column", alignItems: "center", maxWidth: "1100px", width: "100%", zIndex: 2 }}>
        <span className="editorial-badge" style={{ alignSelf: "center", marginBottom: "18px" }}>
          <span className="expertise-pill-dot" />
          {whySection.badge}
        </span>
        <h2 className="editorial-heading" style={{ alignItems: "center", textAlign: "center", marginBottom: "22px" }}>
          {whySection.titlePrefix} <span className="journey-allura-text" style={{ marginLeft: 0 }}>{whySection.titleScript}</span>
        </h2>
        <p style={{ maxWidth: "640px", textAlign: "center", color: "rgba(247, 245, 239, 0.72)", marginBottom: "42px", fontSize: "0.96rem", lineHeight: 1.65 }}>
          {whySection.subtitle}
        </p>

        {/* Desktop & Tablet 3x2 Visual Bento Grid */}
        <div className="why-grid">
          {pillars.map((pillar, idx) => (
            <div key={`${pillar.title}-${idx}`} className="why-card group">
              <div className="why-card-visual">
                <WhyVisual index={idx} />
              </div>
              <div className="why-card-content">
                <h3 className="why-card-title">{pillar.title}</h3>
                <p className="why-card-desc">{pillar.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Frameless Live Blueprint Visual Stage + Interactive Pillar List */}
        <div className="why-mobile-stage">
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "152px",
              padding: "14px 8px",
              borderTop: "1px solid rgba(230, 194, 109, 0.3)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              background:
                "radial-gradient(ellipse at center, rgba(20, 184, 166, 0.08) 0%, rgba(230, 194, 109, 0.04) 48%, transparent 78%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "8px",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: "10px",
                left: "2px",
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                letterSpacing: "0.18em",
                color: "rgba(230, 194, 109, 0.78)",
              }}
            >
              PILLAR {String(activeWhyIdx + 1).padStart(2, "0")} / 06
            </span>
            <div style={{ width: "100%", height: "100%", paddingTop: "14px" }}>
              <WhyVisual index={activeWhyIdx} />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {pillars.map((pillar, idx) => {
              const isOpen = idx === activeWhyIdx;
              return (
                <button
                  key={`mobile-why-${pillar.title}-${idx}`}
                  type="button"
                  onClick={() => setActiveWhyIdx(idx)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: "transparent",
                    border: "none",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                    padding: "16px 2px",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: 0 }}>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.72rem",
                          letterSpacing: "0.14em",
                          color: isOpen ? "#F3D98B" : "rgba(45, 212, 191, 0.65)",
                          fontWeight: 600,
                          flexShrink: 0,
                        }}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontSize: "1rem",
                          fontWeight: isOpen ? 600 : 500,
                          color: isOpen ? "#FFFFFF" : "rgba(247, 245, 239, 0.78)",
                          transition: "color 0.25s ease",
                        }}
                      >
                        {pillar.title}
                      </span>
                    </div>
                    <ChevronDown
                      size={16}
                      style={{
                        color: isOpen ? "#F3D98B" : "rgba(247, 245, 239, 0.45)",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.3s ease, color 0.25s ease",
                        flexShrink: 0,
                      }}
                    />
                  </div>
                  <div className={`smooth-accordion ${isOpen ? "is-open" : ""}`} style={{ marginTop: isOpen ? "8px" : "0px" }}>
                    <div className="smooth-accordion-inner">
                      <p
                        style={{
                          margin: 0,
                          paddingLeft: "30px",
                          fontSize: "0.86rem",
                          lineHeight: 1.58,
                          color: "rgba(247, 245, 239, 0.72)",
                        }}
                      >
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactCtaSection() {
  const { homePage, siteSettings } = useSiteContent();
  const { contactCta } = homePage;
  return (
    <section
      id="contact"
      className="contact-cta-section home-grid-section"
      style={{
        position: "relative",
        backgroundColor: "#070B12",
        padding: "var(--section-gap) 24px 60px",
        textAlign: "center",
        overflow: "hidden",
        zIndex: 5,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-30%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "80%",
          height: "360px",
          background:
            "radial-gradient(ellipse at center, rgba(20, 184, 166, 0.25) 0%, rgba(230, 194, 109, 0.14) 45%, transparent 72%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "var(--font-heading)",
          fontSize: "clamp(3.8rem, 13vw, 11.5rem)",
          letterSpacing: "0.14em",
          color: "transparent",
          WebkitTextStroke: "1px rgba(255, 255, 255, 0.05)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
        }}
      >
        UNIWAY TRAVEL
      </div>

      <div style={{ position: "relative", zIndex: 2, maxWidth: "860px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <span className="editorial-badge" style={{ alignSelf: "center", marginBottom: "22px" }}>
          <span className="expertise-pill-dot" />
          {contactCta.badge}
        </span>

        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2.2rem, 5.2vw, 4.4rem)",
            fontWeight: 500,
            lineHeight: 1.25,
            letterSpacing: "0.02em",
            color: "#FFFFFF",
            margin: "0 0 20px 0",
          }}
        >
          {contactCta.titlePrefix}{" "}
          <span className="journey-allura-text" style={{ marginLeft: 0, display: "block" }}>
            {contactCta.titleScript}
          </span>
        </h2>

        <p style={{ fontSize: "1rem", lineHeight: 1.65, color: "rgba(247, 245, 239, 0.74)", maxWidth: "600px", marginBottom: "36px" }}>
          {contactCta.description}{" "}
          <strong style={{ color: "#5EEAD4" }}>{siteSettings.phoneDisplay}</strong>
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px" }}>
          <Link href={contactCta.primaryHref || "/contact/"} className="uniway-btn">
            <span>{contactCta.primaryLabel}</span>
            <span className="uniway-btn-orb">
              <ArrowRight size={15} />
            </span>
          </Link>
          <Link href={contactCta.secondaryHref || "/destinations/"} className="uniway-btn-glass">
            <span>{contactCta.secondaryLabel}</span>
            <span className="uniway-btn-orb">
              <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

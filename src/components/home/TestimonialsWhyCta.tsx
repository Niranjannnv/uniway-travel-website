"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Quote, Star } from "lucide-react";
import { useSiteContent } from "@/components/SiteContentContext";

function getInitials(name: string): string {
  const parts = name
    .replace(/&/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "UT";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function TestimonialsSection() {
  const { homePage, uniwaytravel_testimonials } = useSiteContent();
  const { testimonials } = homePage;
  const publishedTestimonials = uniwaytravel_testimonials.filter(
    (t) => t.published !== false
  );
  const doubled = [...publishedTestimonials, ...publishedTestimonials];
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const activeIdxRef = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    activeIdxRef.current = 0;
  }, [publishedTestimonials.length]);

  useEffect(() => {
    if (publishedTestimonials.length <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      if (pausedRef.current || document.visibilityState === "hidden") return;
      const el = mobileTrackRef.current;
      if (!el || el.offsetParent === null) return;

      const nextIdx = (activeIdxRef.current + 1) % publishedTestimonials.length;
      activeIdxRef.current = nextIdx;
      const child = el.children[nextIdx] as HTMLElement | undefined;
      if (child) {
        el.scrollTo({
          left: Math.max(0, child.offsetLeft - 20),
          behavior: "smooth",
        });
      }
    }, 3500);

    return () => window.clearInterval(timer);
  }, [publishedTestimonials.length]);

  if (publishedTestimonials.length === 0) return null;

  const handleMobileScroll = () => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    Array.from(el.children).forEach((child, idx) => {
      const node = child as HTMLElement;
      const nodeCenter = node.offsetLeft + node.offsetWidth / 2;
      const dist = Math.abs(center - nodeCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    activeIdxRef.current = closest;
  };

  const renderCard = (
    item: (typeof publishedTestimonials)[number],
    key: string
  ) => (
    <article key={key} className="testimonial-card">
      <div className="testimonial-card-top">
        <div
          className="testimonial-stars"
          aria-label={`${item.rating} out of 5 stars`}
        >
          {Array.from({
            length: Math.min(5, Math.max(1, item.rating || 5)),
          }).map((_, sIdx) => (
            <Star key={sIdx} size={13} fill="#E6C26D" stroke="#E6C26D" />
          ))}
        </div>
        <span className="testimonial-quote-mark" aria-hidden="true">
          <Quote size={18} />
        </span>
      </div>

      <p className="testimonial-quote-text">&ldquo;{item.text}&rdquo;</p>

      <div className="testimonial-author-row">
        <div className="testimonial-avatar" aria-hidden="true">
          {getInitials(item.name)}
        </div>
        <div className="testimonial-author-meta">
          <div className="testimonial-author-name">{item.name}</div>
          <div className="testimonial-author-sub">
            {item.company}
            {item.location ? ` · ${item.location}` : ""}
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <section id="testimonials" className="testimonials-section">
      <div
        className="testimonials-header-container"
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          zIndex: 2,
          paddingInline: "20px",
        }}
      >
        <span className="editorial-badge" style={{ alignSelf: "center" }}>
          <span className="expertise-pill-dot" />
          {testimonials.badge}
        </span>
        <h2
          className="editorial-heading"
          style={{ alignItems: "center", textAlign: "center" }}
        >
          <span>{testimonials.titlePrefix}</span>
          <span className="journey-allura-text" style={{ marginLeft: 0 }}>
            {testimonials.titleScript}
          </span>
        </h2>
        <p
          style={{
            maxWidth: "600px",
            color: "rgba(247, 245, 239, 0.72)",
            marginTop: "12px",
            fontSize: "0.96rem",
            lineHeight: 1.65,
          }}
        >
          {testimonials.subtitle}
        </p>
      </div>

      {/* Desktop: Smooth Infinite Marquee */}
      <div className="testimonials-marquee-wrapper testimonials-desktop-only">
        <div className="testimonials-marquee-track">
          <div className="testimonials-marquee-content">
            {doubled.map((item, idx) =>
              renderCard(item, `desk-${item.id}-${idx}`)
            )}
          </div>
        </div>
      </div>

      {/* Mobile: Full-Width Auto-Scrolling Snap Carousel (No Buttons) */}
      <div className="testimonials-mobile-only">
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          onTouchStart={() => {
            pausedRef.current = true;
          }}
          onTouchEnd={() => {
            window.setTimeout(() => {
              pausedRef.current = false;
            }, 4000);
          }}
          className="testimonials-mobile-track"
        >
          {publishedTestimonials.map((item, idx) =>
            renderCard(item, `mob-${item.id}-${idx}`)
          )}
        </div>
      </div>
    </section>
  );
}

const WHY_CARD_MEDIA = [
  {
    src: "/images/destinations_hero.jpg",
    alt: "Curated coastal and island destinations across India and Asia",
    tag: "01 · 10 DESTINATIONS",
    filter: "grayscale(72%) contrast(1.08) brightness(0.88)",
    objectPosition: "center center",
  },
  {
    src: "/images/why/why_b2b_rates.webp",
    alt: "Direct B2C holiday planning and Kerala B2B agency partnership",
    tag: "02 · B2C + KERALA B2B",
    filter: "contrast(1.06) brightness(0.88)",
    objectPosition: "center 22%",
  },
  {
    src: "/images/why/why_operational_support.webp",
    alt: "24/7 Uniway holiday concierge operations desk",
    tag: "03 · LIVE 24/7 DESK",
    filter: "contrast(1.06) brightness(0.9)",
    objectPosition: "center 25%",
  },
  {
    src: "/images/why/why_flexible_planning.webp",
    alt: "Travel specialist curating tailor-made itineraries with guests",
    tag: "04 · BESPOKE ROUTES",
    filter: "contrast(1.05) brightness(0.9)",
    objectPosition: "center 24%",
  },
  {
    src: "/images/why/why_reliable_delivery.webp",
    alt: "Luxury chauffeur ground transfers at resort arrival",
    tag: "05 · PRIVATE FLEET",
    filter: "contrast(1.06) brightness(0.9)",
    objectPosition: "center 28%",
  },
  {
    src: "/images/why/why_transparent_policies.webp",
    alt: "Trusted travel care and transparent booking policies",
    tag: "06 · 20+ YRS · 200K+",
    filter: "contrast(1.06) brightness(0.88)",
    objectPosition: "center center",
  },
];

export function WhyUniwayTravelSection() {
  const { homePage } = useSiteContent();
  const { whySection } = homePage;
  const cards = [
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
        <p style={{ maxWidth: "640px", textAlign: "center", color: "rgba(247, 245, 239, 0.72)", marginBottom: "56px", fontSize: "0.96rem", lineHeight: 1.65 }}>
          {whySection.subtitle}
        </p>

        <div className="why-grid">
          {cards.map((card, idx) => {
            const media = WHY_CARD_MEDIA[idx] || WHY_CARD_MEDIA[0];
            return (
              <div key={`${card.title}-${idx}`} className="why-card group">
                <div className="why-card-visual">
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    className="why-card-img"
                    style={{
                      filter: media.filter,
                      objectPosition: media.objectPosition,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(7, 11, 18, 0.9) 0%, rgba(7, 11, 18, 0.28) 52%, rgba(230, 194, 109, 0.06) 100%)",
                      pointerEvents: "none",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "10px",
                      bottom: "10px",
                      padding: "4px 10px",
                      borderRadius: "100px",
                      background: "rgba(7, 11, 18, 0.72)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(230, 194, 109, 0.36)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.62rem",
                      letterSpacing: "0.14em",
                      color: idx % 2 === 0 ? "#F3D98B" : "#5EEAD4",
                      fontWeight: 600,
                      pointerEvents: "none",
                    }}
                  >
                    {media.tag}
                  </span>
                </div>
                <div className="why-card-content">
                  <h3 className="why-card-title">{card.title}</h3>
                  <p className="why-card-desc">{card.desc}</p>
                </div>
              </div>
            );
          })}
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
          width: "100%",
          textAlign: "center",
          fontFamily: "var(--font-heading)",
          fontSize: "clamp(2rem, 8.2vw, 7.2rem)",
          letterSpacing: "0.1em",
          color: "transparent",
          WebkitTextStroke: "1px rgba(255, 255, 255, 0.08)",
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

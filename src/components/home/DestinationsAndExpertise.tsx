"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSiteContent } from "@/components/SiteContentContext";
import { HOME_DEST_DEFAULTS } from "@/lib/site-schema";

export function DestinationsShowcaseSection() {
  const { homePage, uniwaytravel_destinations } = useSiteContent();
  const { destinationsHeader } = homePage;
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stackRef = useRef<HTMLDivElement | null>(null);
  const [mobileDestIdx, setMobileDestIdx] = useState(0);

  const storyDestinations = uniwaytravel_destinations.filter(
    (d) => d.published !== false && d.showOnHome !== false
  );

  useEffect(() => {
    let rafId = 0;
    const updateStackTransforms = () => {
      const isHorizontalMobile = window.innerWidth <= 767;
      const isMobileStack = window.innerWidth <= 960;
      const cards = cardRefs.current;
      if (isHorizontalMobile) {
        cards.forEach((card) => {
          if (!card) return;
          card.style.transform = "";
          card.style.filter = "";
        });
        return;
      }
      cards.forEach((card, idx) => {
        if (!card) return;
        const nextCard = cards[idx + 1];
        if (!nextCard) {
          card.style.transform = "translate3d(0, 0, 0) scale(1)";
          card.style.filter = "";
          return;
        }
        const rect = card.getBoundingClientRect();
        const nextRect = nextCard.getBoundingClientRect();
        const gapToOverlap = nextRect.top - rect.top;
        const maxRange = Math.max(240, rect.height);
        const progress = Math.max(0, Math.min(1, 1 - gapToOverlap / maxRange));
        const scale = 1 - progress * (isMobileStack ? 0.032 : 0.045);
        card.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;
        if (!isMobileStack) {
          const brightness = 1 - progress * 0.18;
          card.style.filter = `brightness(${brightness.toFixed(3)})`;
        } else {
          card.style.filter = "";
        }
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateStackTransforms);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateStackTransforms();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [storyDestinations.length]);

  const handleMobileDeckScroll = () => {
    const container = stackRef.current;
    if (!container || window.innerWidth > 767) return;
    const center = container.scrollLeft + container.clientWidth / 2;
    let closest = 0;
    let minDiff = Infinity;
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const diff = Math.abs(cardCenter - center);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setMobileDestIdx(closest);
  };

  const scrollMobileTo = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(storyDestinations.length - 1, nextIdx));
    const card = cardRefs.current[clamped];
    const container = stackRef.current;
    if (card && container) {
      const targetLeft = card.offsetLeft - (container.clientWidth - card.offsetWidth) / 2;
      container.scrollTo({ left: targetLeft, behavior: "smooth" });
      setMobileDestIdx(clamped);
    }
  };

  return (
    <section
      id="destinations"
      className="home-grid-section"
      style={{
        position: "relative",
        backgroundColor: "#070B12",
        padding: "var(--section-gap) 24px 0",
        overflowX: "clip",
        zIndex: 5,
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "64px" }}>
          <span className="editorial-badge" style={{ alignSelf: "center" }}>
            <span className="expertise-pill-dot" />
            {destinationsHeader.badge}
          </span>
          <h2 className="editorial-heading" style={{ alignItems: "center", textAlign: "center" }}>
            <span>{destinationsHeader.titlePrefix}</span>
            <span className="journey-allura-text" style={{ marginLeft: 0 }}>
              {destinationsHeader.titleScript}
            </span>
          </h2>
          <p style={{ maxWidth: "680px", color: "rgba(247, 245, 239, 0.72)", fontSize: "0.96rem", lineHeight: 1.65, marginTop: "14px", marginBottom: "24px" }}>
            {destinationsHeader.subtitle}
          </p>
          <Link href={destinationsHeader.ctaHref || "/packages/"} className="uniway-btn">
            <span>{destinationsHeader.ctaLabel}</span>
            <span className="uniway-btn-orb">
              <ArrowRight size={15} />
            </span>
          </Link>
        </div>

        <div
          ref={stackRef}
          onScroll={handleMobileDeckScroll}
          className="destinations-stack-wrapper"
        >
          {storyDestinations.map((dest, idx) => {
            const fallback = HOME_DEST_DEFAULTS[dest.id];
            const headline = dest.headline || fallback?.headline || dest.tagline;
            const tags = dest.tags && dest.tags.length > 0 ? dest.tags : fallback?.tags || dest.highlights.slice(0, 4);

            return (
              <div
                key={dest.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="destinations-story-card"
                style={
                  {
                    "--stack-top": `${90 + Math.min(idx, 4) * 8}px`,
                    "--mobile-stack-top": `${74 + Math.min(idx, 4) * 5}px`,
                    zIndex: idx + 1,
                  } as React.CSSProperties
                }
              >
                <div
                  className="destinations-story-body"
                  style={{
                    padding: "clamp(22px, 2.8vw, 36px)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "12px",
                    minHeight: 0,
                    overflow: "hidden",
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.68rem",
                        letterSpacing: "0.18em",
                        color: "rgba(45, 212, 191, 0.88)",
                        textTransform: "uppercase",
                        display: "block",
                        marginBottom: "4px",
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")} · {dest.region.toUpperCase()} • {dest.rateNote.toUpperCase()}
                    </span>
                    <h3 style={{ margin: 0, lineHeight: 1.15 }}>
                      <span className="journey-allura-text destinations-story-country" style={{ marginLeft: 0, fontSize: "clamp(1.75rem, 2.7vw, 2.35rem)" }}>
                        {dest.name}
                      </span>
                    </h3>
                  </div>

                  <div style={{ minHeight: 0 }}>
                    <h4 className="destinations-story-headline" style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.3rem, 2.1vw, 1.75rem)", color: "#F7F5EF", marginBottom: "10px", lineHeight: 1.18 }}>
                      {headline}
                    </h4>
                    <p
                      className="destinations-story-desc"
                      style={{
                        fontSize: "0.88rem",
                        lineHeight: 1.6,
                        color: "rgba(247, 245, 239, 0.78)",
                        marginBottom: "14px",
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {dest.description}
                    </p>
                    <div className="destinations-story-tags" style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          style={{
                            padding: "5px 12px",
                            borderRadius: "100px",
                            border: "1px solid rgba(255, 255, 255, 0.16)",
                            background: "rgba(255, 255, 255, 0.05)",
                            fontSize: "0.72rem",
                            color: "rgba(247, 245, 239, 0.88)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Link href={`/destinations/#destination-${dest.id}`} className="dest-explore-button" style={{ padding: "8px 10px 8px 20px", fontSize: "0.74rem" }}>
                      <span>Explore Destination</span>
                      <span className="uniway-btn-orb">
                        <ArrowRight size={14} />
                      </span>
                    </Link>
                  </div>
                </div>

                <div className="destinations-story-media" style={{ position: "relative", height: "100%", minHeight: 0, overflow: "hidden" }}>
                  <img
                    src={dest.image}
                    alt={dest.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                  <div aria-hidden="true" className="destinations-story-scrim" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Horizontal Deck Progress & Controls */}
        {storyDestinations.length > 1 && (
          <div className="destinations-mobile-controls">
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.14em", color: "#F3D98B", fontWeight: 600 }}>
                {String(mobileDestIdx + 1).padStart(2, "0")} / {String(storyDestinations.length).padStart(2, "0")}
              </span>
              <div style={{ width: "84px", height: "2px", background: "rgba(255, 255, 255, 0.12)", borderRadius: "100px", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${((mobileDestIdx + 1) / storyDestinations.length) * 100}%`,
                    height: "100%",
                    background: "linear-gradient(90deg, #14B8A6, #E6C26D)",
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button
                type="button"
                aria-label="Previous destination"
                disabled={mobileDestIdx === 0}
                onClick={() => scrollMobileTo(mobileDestIdx - 1)}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255, 255, 255, 0.18)",
                  background: "rgba(255, 255, 255, 0.04)",
                  color: mobileDestIdx === 0 ? "rgba(255, 255, 255, 0.25)" : "#F7F5EF",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ArrowLeft size={15} />
              </button>
              <button
                type="button"
                aria-label="Next destination"
                disabled={mobileDestIdx === storyDestinations.length - 1}
                onClick={() => scrollMobileTo(mobileDestIdx + 1)}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid rgba(230, 194, 109, 0.45)",
                  background: "rgba(230, 194, 109, 0.1)",
                  color: mobileDestIdx === storyDestinations.length - 1 ? "rgba(255, 255, 255, 0.25)" : "#F3D98B",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function ExpertiseSection() {
  const { homePage } = useSiteContent();
  const { expertise } = homePage;

  return (
    <section id="services" className="expertise-section">
      <svg
        aria-hidden="true"
        className="expertise-bg-illustrations"
        viewBox="0 0 1440 700"
        fill="none"
        stroke="rgba(255, 255, 255, 0.05)"
        strokeWidth="1"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <path d="M 80,680 V 480 H 160 V 680 M 220,680 V 420 L 250,350 L 280,420 V 680 M 1140,680 V 440 H 1230 V 680 M 1260,680 V 390 H 1340 V 680" />
        <path d="M 100,520 Q 720,440 1340,540" strokeDasharray="6 6" />
      </svg>

      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: "700px", textAlign: "center", marginBottom: "40px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <span className="expertise-pill" style={{ alignSelf: "center" }}>
          <span className="expertise-pill-dot" />
          {expertise.badge}
        </span>
        <h2 className="expertise-heading">
          <span>{expertise.titlePrefix}</span>
          <span className="expertise-gradient-text expertise-allura-text">{expertise.titleScript}</span>
        </h2>
      </div>

      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: "1060px" }}>
        <div className="expertise-grid">
          {expertise.cards.map((card, idx) => (
            <div key={`${card.code}-${idx}`} className="expertise-card">
              <div className="card-hud-header">
                <span className="card-waypoint">{card.code}</span>
                <span className="radar-pulse-dot" />
              </div>
              <h3 className="expertise-card-title">{card.title}</h3>
              <p className="expertise-card-desc">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

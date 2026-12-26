"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSiteContent } from "@/components/SiteContentContext";

export function JourneySection() {
  const { homePage } = useSiteContent();
  const { journey } = homePage;
  const milestones = journey.milestones;
  const total = milestones.length;

  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const manualLockScrollY = useRef<number | null>(null);

  useEffect(() => {
    if (total === 0) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let rafId = 0;

    const updateFromScroll = () => {
      const el = sectionRef.current;
      if (!el) return;

      if (manualLockScrollY.current !== null) {
        if (Math.abs(window.scrollY - manualLockScrollY.current) < 70) {
          return;
        }
        manualLockScrollY.current = null;
      }

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startTop = vh * 0.78;
      const endTop = vh * 0.12;
      const span = Math.max(220, startTop - endTop);
      const raw = (startTop - rect.top) / span;
      const clamped = Math.max(0, Math.min(1, raw));

      setScrollPct(clamped * 100);

      const nextIdx =
        total > 1
          ? Math.min(total - 1, Math.max(0, Math.round(clamped * (total - 1))))
          : 0;
      setActiveIdx(nextIdx);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateFromScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateFromScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [total]);

  const active = milestones[activeIdx] || milestones[0];
  if (!active || total === 0) return null;

  const selectMilestone = (nextIdx: number) => {
    const clampedIdx = ((nextIdx % total) + total) % total;
    manualLockScrollY.current = window.scrollY;
    setActiveIdx(clampedIdx);
    setScrollPct(total > 1 ? (clampedIdx / (total - 1)) * 100 : 100);
  };

  const stepMilestone = (delta: number) => {
    selectMilestone(activeIdx + delta);
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="journey-section"
      style={{
        position: "relative",
        backgroundColor: "#070B12",
        padding: "var(--section-gap) 24px 36px",
        overflow: "hidden",
        zIndex: 5,
      }}
    >
      {/* Subtle Ambient Glow (intensifies gently with scroll progress) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "18%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "74%",
          height: "420px",
          background:
            "radial-gradient(ellipse at center, rgba(20, 184, 166, 0.12) 0%, rgba(230, 194, 109, 0.08) 44%, transparent 72%)",
          opacity: 0.55 + (scrollPct / 100) * 0.45,
          filter: "blur(70px)",
          pointerEvents: "none",
          zIndex: 0,
          transition: "opacity 0.25s ease-out",
        }}
      />

      <div style={{ position: "relative", zIndex: 2, maxWidth: "1120px", margin: "0 auto" }}>
        {/* Section Heading */}
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "48px" }}>
          <span className="editorial-badge" style={{ alignSelf: "center" }}>
            <span className="expertise-pill-dot" />
            {journey.badge}
          </span>
          <h2 className="editorial-heading" style={{ alignItems: "center", textAlign: "center", marginBottom: "12px" }}>
            <span>{journey.titlePrefix}</span>
            <span className="journey-allura-text" style={{ marginLeft: 0 }}>
              {journey.titleScript}
            </span>
          </h2>
          <p style={{ maxWidth: "580px", color: "rgba(247, 245, 239, 0.72)", fontSize: "0.95rem", lineHeight: 1.6, margin: 0 }}>
            {journey.subtitle}
          </p>
        </div>

        {/* DESKTOP: Scroll-Lit Flight-Path Horizon + Frameless Split Spotlight */}
        <div className="journey-desktop-editorial">
          {/* Interactive Scroll-Lit Route Rail */}
          <div className="journey-rail-wrap">
            <div className="journey-rail-track" aria-hidden="true">
              <div
                className="journey-rail-progress"
                style={{ width: `${scrollPct.toFixed(2)}%` }}
              />
            </div>

            {milestones.map((m, idx) => {
              const nodeThreshold = total > 1 ? (idx / (total - 1)) * 100 : 0;
              const isActive = idx === activeIdx;
              const isLit = scrollPct >= nodeThreshold - 2 || idx <= activeIdx;
              const isPassed = isLit && !isActive;
              return (
                <button
                  key={`${m.code}-${idx}`}
                  type="button"
                  onClick={() => selectMilestone(idx)}
                  className={`journey-rail-node ${isActive ? "is-active" : ""} ${isPassed ? "is-passed" : ""}`}
                >
                  <span className="journey-rail-dot-outer">
                    <span className="journey-rail-dot-inner" />
                  </span>
                  <span className="journey-rail-year">{m.year}</span>
                  <span className="journey-rail-label">{m.title}</span>
                </button>
              );
            })}
          </div>

          {/* Editorial Split Stage (No Card Box) */}
          <div
            className="journey-spotlight-split"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const diff = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(diff) > 42) {
                stepMilestone(diff < 0 ? 1 : -1);
              }
            }}
          >
            {/* Left: Monumental Year + Controls */}
            <div className="journey-spotlight-left">
              <span className="journey-stage-eyebrow">
                {active.code} · {String(activeIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <div className="journey-monument-year">{active.year}</div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "8px" }}>
                <button
                  type="button"
                  aria-label="Previous milestone"
                  onClick={() => stepMilestone(-1)}
                  className="journey-nav-circle"
                >
                  <ArrowLeft size={15} />
                </button>
                <button
                  type="button"
                  aria-label="Next milestone"
                  onClick={() => stepMilestone(1)}
                  className="journey-nav-circle is-primary"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div className="journey-vertical-divider" aria-hidden="true" />

            {/* Right: Headline + Story + Minimal Chapter Strip */}
            <div className="journey-spotlight-right">
              <h3 className="journey-spotlight-title">{active.title}</h3>
              <p className="journey-spotlight-desc">{active.desc}</p>

              <div className="journey-chapter-strip">
                {milestones.map((m, idx) => {
                  const isActive = idx === activeIdx;
                  const isPassed = idx < activeIdx;
                  return (
                    <button
                      key={`strip-${m.year}-${idx}`}
                      type="button"
                      onClick={() => selectMilestone(idx)}
                      className={`journey-strip-btn ${isActive ? "is-active" : ""} ${isPassed ? "is-passed" : ""}`}
                    >
                      <span className="journey-strip-num">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="journey-strip-name">{m.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE: Scroll-Lit Year Scrubber + Frameless Swipeable Spotlight & Hairline Index */}
        <div
          className="journey-mobile-editorial"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const diff = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(diff) > 42) {
              stepMilestone(diff < 0 ? 1 : -1);
            }
          }}
        >
          {/* Connected Year Ribbon with Scroll-Lit Track */}
          <div style={{ position: "relative" }}>
            <div className="journey-mobile-ribbon">
              {milestones.map((m, idx) => {
                const isActive = idx === activeIdx;
                const isPassed = idx < activeIdx;
                return (
                  <button
                    key={`mob-year-${m.year}-${idx}`}
                    type="button"
                    onClick={() => selectMilestone(idx)}
                    className={`journey-mobile-year-tab ${isActive ? "is-active" : ""} ${isPassed ? "is-passed" : ""}`}
                  >
                    {m.year}
                  </button>
                );
              })}
            </div>
            <div className="journey-mobile-scroll-track" aria-hidden="true">
              <div
                className="journey-mobile-scroll-fill"
                style={{ width: `${Math.max(8, scrollPct).toFixed(2)}%` }}
              />
            </div>
          </div>

          {/* Spotlight Stage */}
          <div className="journey-mobile-spotlight">
            <div className="journey-mobile-watermark" aria-hidden="true">
              {active.year}
            </div>

            <span className="journey-stage-eyebrow">
              {active.code} · {active.year}
            </span>
            <h3 className="journey-mobile-title">{active.title}</h3>
            <p className="journey-mobile-desc">{active.desc}</p>

            <div className="journey-mobile-nav-row">
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.14em", color: "#F3D98B", fontWeight: 600 }}>
                  {String(activeIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
                <div style={{ width: "76px", height: "2px", background: "rgba(255, 255, 255, 0.12)", borderRadius: "100px", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${Math.max(12, scrollPct).toFixed(2)}%`,
                      height: "100%",
                      background: "linear-gradient(90deg, #14B8A6, #E6C26D)",
                      boxShadow: "0 0 8px rgba(230, 194, 109, 0.6)",
                      transition: "width 0.18s ease-out",
                    }}
                  />
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  aria-label="Previous milestone"
                  onClick={() => stepMilestone(-1)}
                  className="journey-nav-circle"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  type="button"
                  aria-label="Next milestone"
                  onClick={() => stepMilestone(1)}
                  className="journey-nav-circle is-primary"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Hairline Chapter Index (Lights up sequentially as you scroll) */}
          <div className="journey-mobile-index">
            {milestones.map((m, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx < activeIdx;
              return (
                <button
                  key={`mob-idx-${m.code}-${idx}`}
                  type="button"
                  onClick={() => selectMilestone(idx)}
                  className={`journey-mobile-index-row ${isActive ? "is-active" : ""} ${isPassed ? "is-passed" : ""}`}
                >
                  <span className="journey-idx-num">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="journey-idx-title">{m.title}</span>
                  <span className="journey-idx-year">{m.year}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

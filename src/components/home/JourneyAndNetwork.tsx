"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSiteContent } from "@/components/SiteContentContext";

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Maps linear scroll progress (0..1) to a continuous milestone index (0..total-1)
 * with smooth reading plateaus centered on every milestone.
 */
function mapProgressWithPlateaus(p: number, total: number): number {
  if (total <= 1) return 0;
  const raw = clamp01(p) * (total - 1);
  const seg = Math.min(total - 2, Math.floor(raw));
  const local = raw - seg;
  // Hold at current milestone for first 25%, glide smoothly over middle 50%, hold at next for last 25%
  const t = local <= 0.25 ? 0 : local >= 0.75 ? 1 : (local - 0.25) / 0.5;
  return seg + easeInOutCubic(t);
}

export function JourneySection() {
  const { homePage } = useSiteContent();
  const { journey } = homePage;
  const milestones = journey.milestones;
  const total = milestones.length;

  const [slideFloat, setSlideFloat] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (total <= 1) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let rafId = 0;

    const updateFromScroll = () => {
      const el = sectionRef.current;
      const stage = stageRef.current;
      if (!el || !stage) return;

      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - stage.clientHeight);
      const passed = Math.max(0, Math.min(scrollable, -rect.top));
      const p = passed / scrollable;

      setSlideFloat(mapProgressWithPlateaus(p, total));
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

  if (total === 0) return null;

  const activeIdx = Math.min(total - 1, Math.max(0, Math.round(slideFloat)));
  const linePct = total > 1 ? (slideFloat / (total - 1)) * 100 : 100;

  const scrollToMilestone = (nextIdx: number) => {
    const clampedIdx = ((nextIdx % total) + total) % total;
    const el = sectionRef.current;
    const stage = stageRef.current;
    if (!el || !stage) {
      setSlideFloat(clampedIdx);
      return;
    }

    const rect = el.getBoundingClientRect();
    const scrollable = Math.max(1, el.offsetHeight - stage.clientHeight);
    const targetProgress = total > 1 ? clampedIdx / (total - 1) : 0;
    const targetY = window.scrollY + rect.top + targetProgress * scrollable;

    const lenis = (
      window as unknown as {
        __uniwayLenis?: { scrollTo: (t: number, opts?: { duration?: number }) => void };
      }
    ).__uniwayLenis;

    if (lenis) {
      lenis.scrollTo(targetY, { duration: 0.65 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      data-no-reveal="true"
      className="journey-section"
      style={{
        position: "relative",
        backgroundColor: "#070B12",
        zIndex: 5,
      }}
    >
      <div ref={stageRef} className="journey-sticky-stage home-grid-section">
        {/* Ambient Glow Behind Active Stage */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "52%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "76%",
            height: "440px",
            background:
              "radial-gradient(ellipse at center, rgba(20, 184, 166, 0.13) 0%, rgba(230, 194, 109, 0.08) 44%, transparent 72%)",
            opacity: 0.55 + (linePct / 100) * 0.45,
            filter: "blur(70px)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <div className="journey-stage-inner">
          {/* Compact Section Heading */}
          <div className="journey-heading-block">
            <span className="editorial-badge" style={{ alignSelf: "center", marginBottom: "10px" }}>
              <span className="expertise-pill-dot" />
              {journey.badge}
            </span>
            <h2 className="editorial-heading" style={{ alignItems: "center", textAlign: "center", marginBottom: "8px" }}>
              <span>{journey.titlePrefix}</span>
              <span className="journey-allura-text" style={{ marginLeft: 0 }}>
                {journey.titleScript}
              </span>
            </h2>
            <p className="journey-subtitle-copy">{journey.subtitle}</p>
          </div>

          {/* Synchronized Dot-Aligned Route Rail (Works cleanly on both PC and Mobile) */}
          <div
            className="journey-rail-wrap"
            style={{ "--rail-count": total } as React.CSSProperties}
          >
            <div className="journey-rail-track" aria-hidden="true">
              <div
                className="journey-rail-progress"
                style={{ width: `${linePct.toFixed(3)}%` }}
              >
                <span className="journey-rail-tip-glow" />
              </div>
            </div>

            {milestones.map((m, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = slideFloat > idx + 0.15;
              return (
                <button
                  key={`${m.code}-${idx}`}
                  type="button"
                  onClick={() => scrollToMilestone(idx)}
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

          {/* Horizontal Sliding Track (1:1 synchronized with the glowing line) */}
          <div
            className="journey-slider-viewport"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const diff = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(diff) > 40) {
                scrollToMilestone(activeIdx + (diff < 0 ? 1 : -1));
              }
            }}
          >
            <div
              className="journey-slider-track"
              style={{
                transform: `translate3d(-${(slideFloat * 100).toFixed(3)}%, 0, 0)`,
              }}
            >
              {milestones.map((m, idx) => (
                <div key={`slide-${m.code}-${idx}`} className="journey-slide-panel">
                  <div className="journey-slide-card-inner">
                    <div className="journey-slide-left">
                      <span className="journey-stage-eyebrow">
                        {m.code} · {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                      </span>
                      <div className="journey-monument-year">{m.year}</div>
                    </div>

                    <div className="journey-vertical-divider" aria-hidden="true" />

                    <div className="journey-slide-right">
                      <h3 className="journey-spotlight-title">{m.title}</h3>
                      <p className="journey-spotlight-desc">{m.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Clean Bottom Controls Bar */}
          <div className="journey-controls-bar">
            <span className="journey-counter-label">
              {String(activeIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} ·{" "}
              <span style={{ color: "rgba(247, 245, 239, 0.52)" }}>SCROLL OR CLICK MILESTONE</span>
            </span>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button
                type="button"
                aria-label="Previous milestone"
                disabled={activeIdx === 0}
                onClick={() => scrollToMilestone(activeIdx - 1)}
                className="journey-nav-circle"
                style={{ opacity: activeIdx === 0 ? 0.35 : 1 }}
              >
                <ArrowLeft size={15} />
              </button>
              <button
                type="button"
                aria-label="Next milestone"
                disabled={activeIdx === total - 1}
                onClick={() => scrollToMilestone(activeIdx + 1)}
                className="journey-nav-circle is-primary"
                style={{ opacity: activeIdx === total - 1 ? 0.35 : 1 }}
              >
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSiteContent } from "@/components/SiteContentContext";

export function JourneySection() {
  const { homePage } = useSiteContent();
  const { journey } = homePage;
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const milestones = journey.milestones;
  const activeMilestone = milestones[activeIdx] || milestones[0];

  const stepMilestone = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + milestones.length) % milestones.length);
  };

  return (
    <section
      id="journey"
      className="journey-section"
      style={{
        position: "relative",
        backgroundColor: "#070B12",
        padding: "var(--section-gap) 24px 0",
        overflow: "hidden",
        zIndex: 5,
      }}
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "12%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "70%",
          height: "380px",
          background:
            "radial-gradient(ellipse at center, rgba(20, 184, 166, 0.08) 0%, rgba(230, 194, 109, 0.04) 45%, transparent 72%)",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div style={{ position: "relative", zIndex: 2, maxWidth: "1140px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "40px" }}>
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

        {/* Symmetric 3x2 Timeline Grid */}
        <div className="journey-bento-grid">
          {milestones.map((m, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={`${m.code}-${idx}`}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={{
                  textAlign: "left",
                  padding: "24px",
                  borderRadius: "20px",
                  border: isActive ? "1px solid rgba(243, 217, 139, 0.78)" : "1px solid rgba(255, 255, 255, 0.1)",
                  background: isActive
                    ? "linear-gradient(145deg, rgba(20, 184, 166, 0.2), rgba(14, 22, 36, 0.94))"
                    : "linear-gradient(145deg, rgba(16, 26, 42, 0.62), rgba(9, 15, 26, 0.88))",
                  backdropFilter: "blur(16px)",
                  boxShadow: isActive
                    ? "inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 14px 36px rgba(20, 184, 166, 0.16)"
                    : "inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 8px 24px rgba(0, 0, 0, 0.3)",
                  transition: "all 0.32s cubic-bezier(0.16, 1, 0.3, 1)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "12px",
                  height: "100%",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.18em", color: isActive ? "#F3D98B" : "rgba(45, 212, 191, 0.82)", fontWeight: 600 }}>
                    {m.code}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: isActive ? "#070B12" : "#F7F5EF",
                      background: isActive ? "linear-gradient(135deg, #F3D98B, #D4A94B)" : "rgba(255, 255, 255, 0.08)",
                      padding: "3px 10px",
                      borderRadius: "100px",
                    }}
                  >
                    {m.year}
                  </span>
                </div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.32rem", color: "#F7F5EF", margin: "0 0 8px 0" }}>
                    {m.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", lineHeight: 1.58, color: "rgba(247, 245, 239, 0.74)", margin: 0 }}>
                    {m.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Centered Year Progress Bar (Desktop & Tablet) */}
        <div
          className="journey-desktop-bar"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "10px 16px",
            borderRadius: "100px",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            background: "rgba(16, 26, 42, 0.62)",
            backdropFilter: "blur(18px)",
            flexWrap: "wrap",
            gap: "8px",
            maxWidth: "780px",
            margin: "0 auto",
          }}
        >
          {milestones.map((m, idx) => (
            <button
              key={`${m.year}-${idx}`}
              type="button"
              onClick={() => setActiveIdx(idx)}
              style={{
                background: idx === activeIdx ? "linear-gradient(135deg, #F3D98B, #D4A94B)" : "transparent",
                color: idx === activeIdx ? "#070B12" : "rgba(247, 245, 239, 0.72)",
                border: idx === activeIdx ? "1px solid rgba(255, 255, 255, 0.55)" : "1px solid transparent",
                borderRadius: "100px",
                padding: "7px 16px",
                fontFamily: "var(--font-mono)",
                fontSize: "0.74rem",
                fontWeight: 700,
                transition: "all 0.25s ease",
              }}
            >
              {m.year}
            </button>
          ))}
        </div>

        {/* Mobile Interactive Year-Scrubber Editorial Stage (Zero Stacked Boxes) */}
        {activeMilestone && (
          <div
            className="journey-mobile-stage"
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
            {/* Connected Year Timeline Ribbon */}
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                overflowX: "auto",
                scrollbarWidth: "none",
                padding: "6px 2px 14px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {milestones.map((m, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={`m-year-${m.year}-${idx}`}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      flexShrink: 0,
                      padding: "7px 14px",
                      borderRadius: "100px",
                      border: isActive ? "1px solid rgba(243, 217, 139, 0.72)" : "1px solid rgba(255, 255, 255, 0.12)",
                      background: isActive ? "linear-gradient(135deg, #F3D98B, #D4A94B)" : "transparent",
                      color: isActive ? "#070B12" : "rgba(247, 245, 239, 0.72)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      transition: "all 0.25s ease",
                    }}
                  >
                    {m.year}
                  </button>
                );
              })}
            </div>

            {/* Frameless Editorial Spotlight Stage */}
            <div
              style={{
                position: "relative",
                padding: "28px 4px 20px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                overflow: "hidden",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  right: "-4px",
                  top: "4px",
                  fontFamily: "var(--font-heading)",
                  fontSize: "5.2rem",
                  lineHeight: 0.9,
                  color: "transparent",
                  WebkitTextStroke: "1px rgba(230, 194, 109, 0.16)",
                  pointerEvents: "none",
                  userSelect: "none",
                }}
              >
                {activeMilestone.year}
              </div>

              <span
                style={{
                  display: "inline-block",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.68rem",
                  letterSpacing: "0.18em",
                  color: "#2DD4BF",
                  textTransform: "uppercase",
                  marginBottom: "10px",
                }}
              >
                {activeMilestone.code} · {activeMilestone.year}
              </span>

              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.65rem",
                  lineHeight: 1.2,
                  color: "#F7F5EF",
                  margin: "0 0 12px 0",
                  position: "relative",
                }}
              >
                {activeMilestone.title}
              </h3>

              <p
                style={{
                  fontSize: "0.92rem",
                  lineHeight: 1.65,
                  color: "rgba(247, 245, 239, 0.78)",
                  margin: 0,
                  position: "relative",
                }}
              >
                {activeMilestone.desc}
              </p>
            </div>

            {/* Stage Navigation Row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "14px" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.14em", color: "rgba(247, 245, 239, 0.56)" }}>
                {String(activeIdx + 1).padStart(2, "0")} / {String(milestones.length).padStart(2, "0")}
              </span>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  aria-label="Previous milestone"
                  onClick={() => stepMilestone(-1)}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255, 255, 255, 0.16)",
                    background: "transparent",
                    color: "#F7F5EF",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ArrowLeft size={15} />
                </button>
                <button
                  type="button"
                  aria-label="Next milestone"
                  onClick={() => stepMilestone(1)}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    border: "1px solid rgba(230, 194, 109, 0.45)",
                    background: "rgba(230, 194, 109, 0.1)",
                    color: "#F3D98B",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { useSiteContent } from "@/components/SiteContentContext";

export function JourneySection() {
  const { homePage } = useSiteContent();
  const { journey } = homePage;
  const [activeIdx, setActiveIdx] = useState(0);
  const milestones = journey.milestones;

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

        {/* Centered Year Progress Bar */}
        <div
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
      </div>
    </section>
  );
}

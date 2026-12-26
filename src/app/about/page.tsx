"use client";

import React, { useEffect, useRef, useState } from "react";
import { ContactCtaSection } from "@/components/home/TestimonialsWhyCta";
import { useSiteContent } from "@/components/SiteContentContext";
import { StoriesBook } from "@/components/about/StoriesBook";

function StatBox({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const ran = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !ran.current) {
          ran.current = true;
          const start = performance.now();
          const anim = (now: number) => {
            const p = Math.min(1, (now - start) / 1000);
            setVal(Math.round((1 - Math.pow(1 - p, 3)) * target));
            if (p < 1) requestAnimationFrame(anim);
          };
          requestAnimationFrame(anim);
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <div
      ref={ref}
      style={{
        padding: "28px 24px",
        borderRadius: "18px",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        background: "linear-gradient(135deg, rgba(16, 26, 42, 0.72), rgba(8, 13, 22, 0.92))",
        backdropFilter: "blur(16px)",
        textAlign: "center",
      }}
    >
      <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.2rem, 3.6vw, 3rem)", color: "#F7F5EF", marginBottom: "8px" }}>
        {val}
        <span style={{ color: "#E6C26D" }}>{suffix}</span>
      </h3>
      <p style={{ fontSize: "0.86rem", color: "rgba(247, 245, 239, 0.68)", margin: 0 }}>{label}</p>
    </div>
  );
}

export default function AboutPage() {
  const { aboutPage } = useSiteContent();

  return (
    <div style={{ backgroundColor: "#070B12", color: "#F7F5EF", width: "100%", minHeight: "100vh", position: "relative" }}>
      {/* Editorial Hero with Matching Golden-Hour Coastal Bay */}
      <section
        style={{
          position: "relative",
          minHeight: "82vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "160px 24px 100px",
          overflow: "hidden",
        }}
      >
        <img
          src={aboutPage.heroImage || "/images/about_hero.jpg"}
          alt="Serene tropical resort bay at golden hour"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.62,
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(7,11,18,0.35) 0%, rgba(7,11,18,0.45) 60%, #070B12 100%)",
          }}
        />
        <div className="editorial-grid-bg" />

        <div style={{ position: "relative", zIndex: 2, maxWidth: "820px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span className="editorial-badge" style={{ alignSelf: "center", marginBottom: "18px" }}>
            <span className="expertise-pill-dot" />
            {aboutPage.heroBadge}
          </span>
          <h1
            className="hero-stagger-1"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.2rem, 5.5vw, 4rem)",
              fontWeight: 500,
              lineHeight: 1.15,
              color: "#FFFFFF",
              marginBottom: "20px",
              textShadow: "0 4px 24px rgba(0, 0, 0, 0.55)",
            }}
          >
            {aboutPage.heroTitlePrefix}{" "}
            <span className="journey-allura-text" style={{ marginLeft: "4px" }}>{aboutPage.heroScriptWord}</span>
          </h1>
          <p
            className="hero-stagger-2"
            style={{ fontSize: "clamp(1rem, 1.6vw, 1.16rem)", lineHeight: 1.7, color: "rgba(247, 245, 239, 0.88)", maxWidth: "700px", fontWeight: 400 }}
          >
            {aboutPage.heroDescription}
          </p>
        </div>
      </section>

      {/* Our History — WebGL 3D Curved Page-Turn Book (No scroll-writing delay) */}
      <StoriesBook
        badge={aboutPage.historyBadge}
        titlePrefix={aboutPage.historyTitlePrefix}
        titleScriptWord={aboutPage.historyScriptWord}
        chapters={aboutPage.chapters}
      />

      {/* Overview & Stats */}
      <section style={{ padding: "64px 18px", maxWidth: "1100px", margin: "0 auto", boxSizing: "border-box" }}>
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)",
            textAlign: "center",
            color: "#F7F5EF",
            marginBottom: "40px",
            lineHeight: 1.25,
          }}
        >
          {aboutPage.statsHeadline}
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: "18px" }}>
          {aboutPage.stats.map((st, idx) => (
            <StatBox key={`${st.label}-${idx}`} target={st.target} suffix={st.suffix} label={st.label} />
          ))}
        </div>
      </section>

      {/* Purpose, Mission & Vision */}
      <section style={{ padding: "48px 18px 80px", maxWidth: "1140px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "68px", boxSizing: "border-box" }}>
        <style>{`
          @media (max-width: 767px) {
            .about-vision-text {
              order: -1;
            }
          }
        `}</style>
        <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto" }}>
          <span className="editorial-badge" style={{ marginBottom: "18px" }}>
            <span className="expertise-pill-dot" />
            {aboutPage.purposeBadge}
          </span>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)", color: "#F7F5EF", lineHeight: 1.25 }}>
            {aboutPage.purposeHeadline}
          </h2>
        </div>

        {/* Mission */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "32px", alignItems: "center" }}>
          <div>
            <span className="editorial-badge">
              <span className="expertise-pill-dot" />
              {aboutPage.missionBadge}
            </span>
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "#F7F5EF", marginBottom: "16px" }}>
              {aboutPage.missionTitle}
            </h3>
            <p className="editorial-paragraph">
              {aboutPage.missionText}
            </p>
          </div>
          <div style={{ borderRadius: "22px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.14)" }}>
            <img
              src={aboutPage.missionImage || "/images/destinations/vietnam.webp"}
              alt="Emerald bay cruising representing Uniway Travel mission"
              style={{ width: "100%", height: "clamp(240px, 42vw, 340px)", objectFit: "cover", display: "block" }}
            />
          </div>
        </div>

        {/* Vision (Text first on mobile via .about-vision-text) */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "32px", alignItems: "center" }}>
          <div style={{ borderRadius: "22px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.14)" }}>
            <img
              src={aboutPage.visionImage || "/images/destinations/sri-lanka.jpg"}
              alt="Tropical hill and ocean horizon symbolizing Uniway Travel vision"
              style={{ width: "100%", height: "clamp(240px, 42vw, 340px)", objectFit: "cover", display: "block" }}
            />
          </div>
          <div className="about-vision-text">
            <span className="editorial-badge">
              <span className="expertise-pill-dot" />
              {aboutPage.visionBadge}
            </span>
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "#F7F5EF", marginBottom: "16px" }}>
              {aboutPage.visionTitle}
            </h3>
            <p className="editorial-paragraph">
              {aboutPage.visionText}
            </p>
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </div>
  );
}

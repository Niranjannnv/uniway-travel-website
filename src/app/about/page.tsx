"use client";

import React, { useEffect, useRef, useState } from "react";
import { ContactCtaSection } from "@/components/home/TestimonialsWhyCta";
import { useSiteContent } from "@/components/SiteContentContext";
import { AboutChapter } from "@/lib/site-schema";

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

function LeftBookPage({ chapter }: { chapter: AboutChapter }) {
  return (
    <div
      style={{
        backgroundColor: "#efe7d6",
        color: "#1b2821",
        borderRadius: "14px 4px 4px 14px",
        padding: "clamp(16px, 2vw, 22px)",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "10px",
        height: "100%",
        boxShadow: "inset -10px 0 22px rgba(0, 0, 0, 0.08)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.9rem", fontWeight: 700, color: "#0B1928", lineHeight: 1 }}>
            {chapter.year}
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#5a4a35" }}>
            GPS: {chapter.coordinates}
          </span>
        </div>

        <div style={{ fontSize: "0.76rem", fontWeight: 600, color: "#4e4434", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          {chapter.city} / {chapter.country}
        </div>

        <div
          style={{
            backgroundColor: "#faf7f0",
            padding: "8px 8px 14px",
            borderRadius: "4px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.16)",
            transform: "rotate(-1deg)",
          }}
        >
          <img
            src={chapter.photo}
            alt={`Scrapbook photograph of ${chapter.city} – Uniway Travel history`}
            style={{ width: "100%", height: "152px", objectFit: "cover", borderRadius: "2px", display: "block" }}
          />
        </div>

        <p style={{ fontFamily: "var(--font-reenie-beanie), var(--font-caveat), cursive", fontSize: "1.22rem", lineHeight: 1.25, color: "#2b362f", margin: 0 }}>
          {chapter.noteLeft}
        </p>
      </div>

      <div
        style={{
          alignSelf: "flex-end",
          border: `2px solid ${chapter.stampColor}`,
          color: chapter.stampColor,
          padding: "5px 10px",
          borderRadius: "8px",
          fontFamily: "var(--font-mono)",
          fontSize: "0.62rem",
          fontWeight: 700,
          textTransform: "uppercase",
          transform: "rotate(-4deg)",
        }}
      >
        <div>UNIWAY PASSPORT</div>
        <div>{chapter.stampText}</div>
      </div>
    </div>
  );
}

function RightBookPage({
  chapter,
  chapterNumber,
  totalChapters,
}: {
  chapter: AboutChapter;
  chapterNumber: number;
  totalChapters: number;
}) {
  return (
    <div
      style={{
        backgroundColor: "#f5efe0",
        color: "#1b2821",
        borderRadius: "4px 14px 14px 4px",
        padding: "clamp(16px, 2vw, 22px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "10px",
        height: "100%",
        boxShadow: "inset 10px 0 22px rgba(0, 0, 0, 0.08)",
      }}
    >
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#685b47", letterSpacing: "0.14em" }}>
            UNIWAY EXPEDITIONS • 0{chapterNumber} / 0{totalChapters}
          </span>
          <span style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.08rem", color: "#5a4a35", fontWeight: 600 }}>
            {chapter.date}
          </span>
        </div>

        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.65rem", color: "#0B1928", marginBottom: "4px" }}>
          {chapter.title}
        </h3>
        <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#9D7527", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
          {chapter.action}
        </div>

        <p style={{ fontSize: "0.9rem", lineHeight: 1.62, color: "#2d3830", marginBottom: "14px" }}>
          {chapter.story}
        </p>

        <blockquote
          style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontStyle: "italic",
            fontSize: "1rem",
            color: "#0B1928",
            borderLeft: "2px solid #D4A94B",
            paddingLeft: "12px",
            marginBottom: "8px",
          }}
        >
          {chapter.quote}
        </blockquote>
      </div>

      <div style={{ borderTop: "1px dashed rgba(90, 74, 53, 0.25)", paddingTop: "10px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
        <span style={{ fontFamily: "var(--font-reenie-beanie), var(--font-caveat), cursive", fontSize: "1.22rem", lineHeight: 1.2, color: "#2b362f" }}>
          {chapter.noteRight}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "#685b47", letterSpacing: "0.12em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
          {chapterNumber < totalChapters ? "Scroll ↓ Turn Page" : "Chapter Complete"}
        </span>
      </div>
    </div>
  );
}

function MobileBookPage({
  chapter,
  chapterNumber,
  totalChapters,
  backgroundColor,
  style,
}: {
  chapter: AboutChapter;
  chapterNumber: number;
  totalChapters: number;
  backgroundColor: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor,
        color: "#1b2821",
        borderRadius: "14px",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "8px",
        overflow: "hidden",
        ...style,
      }}
    >
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "4px" }}>
          <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.6rem", fontWeight: 700, color: "#0B1928", lineHeight: 1 }}>
            {chapter.year}
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "#5a4a35" }}>
            0{chapterNumber} / 0{totalChapters}
          </span>
        </div>
        <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#9D7527", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>
          {chapter.city} • {chapter.action}
        </div>
        <div style={{ borderRadius: "10px", overflow: "hidden", marginBottom: "10px" }}>
          <img
            src={chapter.photo}
            alt={`${chapter.city} – Uniway Travel history`}
            style={{ width: "100%", height: "138px", objectFit: "cover", display: "block" }}
          />
        </div>
        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.3rem", color: "#0B1928", marginBottom: "6px", lineHeight: 1.15 }}>
          {chapter.title}
        </h3>
        <p style={{ fontSize: "0.84rem", lineHeight: 1.5, color: "#2d3830", marginBottom: "8px" }}>
          {chapter.story}
        </p>
      </div>

      <div>
        <blockquote
          style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontStyle: "italic",
            fontSize: "0.88rem",
            color: "#0B1928",
            borderLeft: "2px solid #D4A94B",
            paddingLeft: "10px",
            marginBottom: "8px",
          }}
        >
          {chapter.quote}
        </blockquote>
        <div style={{ borderTop: "1px dashed rgba(90, 74, 53, 0.25)", paddingTop: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-reenie-beanie), var(--font-caveat), cursive", fontSize: "1.08rem", color: "#2b362f" }}>
            {chapter.noteRight}
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "#685b47", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            {chapterNumber < totalChapters ? "Scroll ↓ Turn" : "Chapter Complete"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  const { aboutPage } = useSiteContent();
  const chapters = aboutPage.chapters;
  const [scrollProgress, setScrollProgress] = useState(0);
  const runwayRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.title = "About Uniway Travel | B2C Holidays & Kerala B2B Hub";
  }, []);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = runwayRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const passed = Math.max(0, Math.min(scrollable, -rect.top));
        const normalized = passed / scrollable;
        setScrollProgress(normalized * Math.max(1, chapters.length - 1));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [chapters.length]);

  const maxTurnIdx = Math.max(0, chapters.length - 2);
  const turnIdx = Math.min(maxTurnIdx, Math.max(0, Math.floor(scrollProgress)));
  const rawLocal = Math.max(0, Math.min(1, scrollProgress - turnIdx));
  // Smooth reading plateau at 0..0.14 and 0.86..1.0, turning cleanly across the center spine in between
  const turnT = rawLocal <= 0.14 ? 0 : rawLocal >= 0.86 ? 1 : (rawLocal - 0.14) / 0.72;
  const easedT = turnT < 0.5 ? 2 * turnT * turnT : 1 - Math.pow(-2 * turnT + 2, 2) / 2;
  const flipAngle = easedT * 180;

  const leftBaseChapter = chapters[turnIdx] || chapters[0];
  const rightBaseChapter = chapters[Math.min(chapters.length - 1, turnIdx + 1)] || leftBaseChapter;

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

      {/* Our History — Scroll-Driven Center-Spine 3D Passport Book (Desktop) + Clean Stack (Mobile) */}
      <section
        ref={runwayRef}
        data-no-reveal="true"
        className="book-runway-section"
      >
        <style>{`
          .book-runway-section {
            position: relative;
            min-height: 420vh;
            background-color: #070B12;
            padding: 70px 24px;
          }
          .book-sticky-container {
            position: sticky;
            top: 76px;
            z-index: 2;
            max-width: 1020px;
            margin: 0 auto;
          }
          .book-spread-viewport {
            perspective: 2200px;
          }
          .book-spread-shell {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            background: linear-gradient(135deg, #101A2B, #090F1A);
            border-radius: 22px;
            padding: 12px;
            border: 1px solid rgba(255, 255, 255, 0.14);
            box-shadow: 0 30px 70px rgba(0, 0, 0, 0.78);
            position: relative;
            height: clamp(390px, 64vh, 455px);
            transform-style: preserve-3d;
          }
          .book-base-left {
            grid-column: 1;
            position: relative;
            z-index: 1;
            height: 100%;
          }
          .book-base-right {
            grid-column: 2;
            position: relative;
            z-index: 1;
            height: 100%;
          }
          .book-spine-crease {
            position: absolute;
            top: 12px;
            bottom: 12px;
            left: 50%;
            width: 28px;
            transform: translateX(-50%);
            background: linear-gradient(to right, rgba(0,0,0,0.22), rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.22));
            pointer-events: none;
            z-index: 8;
          }
          .book-flip-leaf {
            position: absolute;
            top: 12px;
            bottom: 12px;
            left: 50%;
            width: calc(50% - 12px);
            transform-origin: left center;
            transform-style: preserve-3d;
            z-index: 6;
            pointer-events: none;
            will-change: transform;
          }
          .book-leaf-face {
            position: absolute;
            inset: 0;
            backface-visibility: hidden;
            -webkit-backface-visibility: hidden;
          }
          .book-leaf-back {
            transform: rotateY(180deg);
          }
          .book-mobile-flip-viewport {
            display: none;
          }
          @media (max-width: 860px) {
            .book-runway-section {
              min-height: 360vh;
              padding: 40px 16px 60px;
              overflow-x: clip;
            }
            .book-sticky-container {
              position: sticky;
              top: 72px;
              max-width: 440px;
              margin: 0 auto;
            }
            .book-spread-viewport {
              display: none;
            }
            .book-mobile-flip-viewport {
              display: block;
              perspective: 1400px;
              width: 100%;
            }
            .book-mobile-flip-shell {
              position: relative;
              width: 100%;
              height: clamp(465px, 68vh, 520px);
              border-radius: 20px;
              padding: 8px;
              background: linear-gradient(135deg, #101A2B, #090F1A);
              border: 1px solid rgba(255, 255, 255, 0.16);
              box-shadow: 0 24px 60px rgba(0, 0, 0, 0.72), 4px 0 0 #d8ccb4;
              overflow: hidden;
            }
            .book-mobile-stage {
              position: relative;
              width: 100%;
              height: 100%;
              border-radius: 14px;
              overflow: hidden;
              perspective: 1400px;
            }
          }
        `}</style>
        <div className="editorial-grid-bg" />
        <div className="book-sticky-container">
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "20px" }}>
            <span className="editorial-badge" style={{ alignSelf: "center", marginBottom: "6px" }}>
              <span className="expertise-pill-dot" />
              {aboutPage.historyBadge}
            </span>
            <h2 className="editorial-heading" style={{ alignItems: "center", textAlign: "center", marginBottom: "0px", fontSize: "clamp(1.6rem, 2.8vw, 2.3rem)" }}>
              <span>{aboutPage.historyTitlePrefix} <span className="journey-allura-text" style={{ marginLeft: "4px" }}>{aboutPage.historyScriptWord}</span></span>
            </h2>
          </div>

          {/* Desktop Center-Spine 3D Book */}
          <div className="book-spread-viewport">
            <div className="book-spread-shell">
              <div className="book-base-left">
                <LeftBookPage chapter={leftBaseChapter} />
              </div>

              <div className="book-base-right">
                <RightBookPage
                  chapter={rightBaseChapter}
                  chapterNumber={turnIdx + 2}
                  totalChapters={chapters.length}
                />
              </div>

              <div
                className="book-flip-leaf"
                style={{
                  transform: `rotateY(-${flipAngle.toFixed(2)}deg)`,
                }}
              >
                <div className="book-leaf-face">
                  <RightBookPage
                    chapter={leftBaseChapter}
                    chapterNumber={turnIdx + 1}
                    totalChapters={chapters.length}
                  />
                </div>
                <div className="book-leaf-face book-leaf-back">
                  <LeftBookPage chapter={rightBaseChapter} />
                </div>
              </div>

              <div className="book-spine-crease" aria-hidden="true" />
            </div>
          </div>

          {/* Mobile Scroll-Driven Single-Page Book Turn (Contained cleanly — zero fly-off) */}
          <div className="book-mobile-flip-viewport">
            <div className="book-mobile-flip-shell">
              <div className="book-mobile-stage">
                <MobileBookPage
                  chapter={rightBaseChapter}
                  chapterNumber={turnIdx + 2}
                  totalChapters={chapters.length}
                  backgroundColor="#f3ecdc"
                  style={{
                    transform: `scale(${(0.955 + easedT * 0.045).toFixed(4)})`,
                    filter: `brightness(${(0.76 + easedT * 0.24).toFixed(3)})`,
                    boxShadow: "inset 10px 0 22px rgba(0, 0, 0, 0.08)",
                    zIndex: 1,
                  }}
                />
                <MobileBookPage
                  chapter={leftBaseChapter}
                  chapterNumber={turnIdx + 1}
                  totalChapters={chapters.length}
                  backgroundColor="#f7f1e3"
                  style={{
                    transformOrigin: "left center",
                    transform: `translateX(${(-easedT * 108).toFixed(2)}%) rotateY(${(-easedT * 26).toFixed(2)}deg) scale(${(1 - easedT * 0.03).toFixed(4)})`,
                    boxShadow: "10px 0 28px rgba(0, 0, 0, 0.34), inset -14px 0 26px rgba(90, 74, 53, 0.12)",
                    zIndex: 3,
                    willChange: "transform",
                    pointerEvents: easedT > 0.5 ? "none" : "auto",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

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

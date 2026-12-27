"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSiteContent } from "@/components/SiteContentContext";
import { usePreloader } from "@/components/PreloaderContext";
import { GoldenScrollGlobe } from "@/components/home/GoldenScrollGlobe";

const DESKTOP_HERO_VIDEOS = [
  {
    id: "uniway",
    src: "/videos/hero-uniway.mp4",
    type: "video/mp4",
    poster: "/images/destinations/maldives.jpg",
  },
  {
    id: "bali",
    src: "/videos/hero-bali.webm",
    type: "video/webm",
    poster: "/images/destinations/indonesia.jpg",
  },
  {
    id: "coastal",
    src: "/videos/hero-coastal.webm",
    type: "video/webm",
    poster: "/images/destinations/thailand.webp",
  },
];

const MOBILE_HERO_VIDEOS = [
  {
    id: "mobile-1",
    src: "/videos/mobile-hero-1.mp4",
    type: "video/mp4",
    poster: "/images/destinations/maldives.jpg",
  },
  {
    id: "mobile-2",
    src: "/videos/mobile-hero-2.mp4",
    type: "video/mp4",
    poster: "/images/destinations/indonesia.jpg",
  },
  {
    id: "mobile-3",
    src: "/videos/mobile-hero-3.mp4",
    type: "video/mp4",
    poster: "/images/destinations/thailand.webp",
  },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const duration = 1100;
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(Math.round(eased * target));
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <div
      ref={ref}
      style={{
        fontFamily: "var(--font-heading)",
        fontSize: "clamp(1.55rem, 4.2vw, 3rem)",
        fontWeight: 500,
        color: "#F7F5EF",
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      {val}
      <span style={{ color: "#E6C26D" }}>{suffix}</span>
    </div>
  );
}

export function HeroSection() {
  const { homePage } = useSiteContent();
  const { hero } = homePage;
  const { preloaderFinished, reportHeroMediaReady } = usePreloader();
  const [activeIdx, setActiveIdx] = useState(0);
  const [deviceTier, setDeviceTier] = useState<"mobile" | "desktop" | null>(null);
  const [heroInView, setHeroInView] = useState(true);
  const [firstClipCanPlay, setFirstClipCanPlay] = useState(false);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const posterImgRef = useRef<HTMLImageElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const heroVideos =
    deviceTier === "mobile"
      ? hero.mobileVideos
      : deviceTier === "desktop"
      ? hero.desktopVideos
      : [];

  const activePosterSrc =
    heroVideos[activeIdx]?.poster ||
    heroVideos[0]?.poster ||
    hero.fallbackPoster ||
    "/images/destinations/maldives.jpg";

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const syncTier = () => setDeviceTier(mq.matches ? "mobile" : "desktop");
    syncTier();
    mq.addEventListener("change", syncTier);
    return () => mq.removeEventListener("change", syncTier);
  }, []);

  useEffect(() => {
    const el = heroSectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Wait only for first-screen hero poster/images + primary hero video ("canplaythrough" or cached readyState)
  useEffect(() => {
    if (!deviceTier) return;
    let cancelled = false;
    const cleanups: Array<() => void> = [];

    const waitImgEl = (img: HTMLImageElement | null) => {
      if (!img) return Promise.resolve();
      if (img.complete) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const finish = () => {
          img.removeEventListener("load", finish);
          img.removeEventListener("error", finish);
          resolve();
        };
        img.addEventListener("load", finish, { once: true });
        img.addEventListener("error", finish, { once: true });
        cleanups.push(() => {
          img.removeEventListener("load", finish);
          img.removeEventListener("error", finish);
        });
      });
    };

    const waitPosterUrl = (url?: string) => {
      if (!url) return Promise.resolve();
      if (posterImgRef.current?.getAttribute("src") === url) {
        return waitImgEl(posterImgRef.current);
      }
      const probe = new Image();
      probe.src = url;
      return waitImgEl(probe);
    };

    const primaryVid = videoRefs.current[0];
    const primaryClip = heroVideos[0];

    const waitPrimaryVideo = () => {
      if (!primaryVid || !primaryClip?.src) {
        return Promise.resolve();
      }
      if (primaryVid.readyState >= 2) {
        setFirstClipCanPlay(true);
      }
      if (
        primaryVid.readyState >= 4 ||
        primaryVid.networkState === HTMLMediaElement.NETWORK_NO_SOURCE
      ) {
        setFirstClipCanPlay(true);
        return Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        const onCanPlay = () => {
          if (!cancelled) setFirstClipCanPlay(true);
        };
        const onReady = () => {
          if (!cancelled && primaryVid.readyState >= 2) {
            setFirstClipCanPlay(true);
          }
          cleanup();
          resolve();
        };
        const onError = () => {
          cleanup();
          resolve();
        };
        const cleanup = () => {
          primaryVid.removeEventListener("canplay", onCanPlay);
          primaryVid.removeEventListener("canplaythrough", onReady);
          primaryVid.removeEventListener("error", onError);
        };
        primaryVid.addEventListener("canplay", onCanPlay, { once: true });
        primaryVid.addEventListener("canplaythrough", onReady, { once: true });
        primaryVid.addEventListener("error", onError, { once: true });
        cleanups.push(cleanup);
      });
    };

    Promise.all([
      waitImgEl(posterImgRef.current),
      waitPosterUrl(primaryClip?.poster),
      waitPrimaryVideo(),
    ]).then(() => {
      if (!cancelled) {
        reportHeroMediaReady();
      }
    });

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, [deviceTier, heroVideos, reportHeroMediaReady]);

  useEffect(() => {
    if (!heroVideos.length || !heroInView || !preloaderFinished) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % heroVideos.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroVideos.length, heroInView, preloaderFinished]);

  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (heroInView && idx === activeIdx) {
        if (vid.readyState >= 1 && Math.abs(vid.currentTime) > 0.2) {
          vid.currentTime = 0;
        }
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeIdx, deviceTier, heroInView]);

  return (
    <section
      ref={heroSectionRef}
      id="top"
      style={{
        position: "relative",
        isolation: "isolate",
        width: "100%",
        height: "100svh",
        minHeight: "620px",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#070B12",
      }}
    >
      {/* Always-visible hero poster placeholder underneath while video buffers or on slow networks */}
      <img
        ref={posterImgRef}
        src={activePosterSrc}
        alt="Uniway Travel Luxury Coastal Horizon"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      {/* Combined 3-Video Seamless Hero Reel (Dedicated Mobile MP4s on <= 767px, Desktop Reel on > 767px) */}
      {heroVideos.map((clip, idx) => (
        <video
          key={`${deviceTier}-${clip.id}`}
          ref={(el) => {
            videoRefs.current[idx] = el;
          }}
          autoPlay={idx === activeIdx}
          loop
          muted
          playsInline
          preload={idx === activeIdx ? "auto" : firstClipCanPlay ? "metadata" : "none"}
          poster={clip.poster}
          onCanPlay={idx === 0 ? () => setFirstClipCanPlay(true) : undefined}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 1,
            opacity: idx === activeIdx && (idx !== 0 || firstClipCanPlay) ? 1 : 0,
            transition: "opacity 1.15s cubic-bezier(0.22, 1, 0.36, 1)",
            pointerEvents: "none",
          }}
        >
          <source src={clip.src} type={clip.type} />
        </video>
      ))}

      {/* Hero Center Typography & New Architectural Buttons */}
      <div style={{ position: "relative", zIndex: 3, textAlign: "center", padding: "0 20px", maxWidth: "960px", width: "100%" }}>
        <h1
          className="hero-stagger-1"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2.15rem, 6vw, 4.9rem)",
            fontWeight: 500,
            letterSpacing: "0.02em",
            color: "#FFFFFF",
            margin: "0 0 16px 0",
            lineHeight: 1.12,
            textShadow: "0 4px 26px rgba(0, 0, 0, 0.62), 0 1px 6px rgba(0, 0, 0, 0.5)",
          }}
        >
          {hero.headline}
        </h1>
        <p
          className="hero-stagger-2"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "clamp(0.66rem, 1.25vw, 0.9rem)",
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#FFE082",
            margin: "0 auto 32px auto",
            padding: "8px 18px",
            display: "inline-block",
            maxWidth: "100%",
            borderRadius: "100px",
            background: "rgba(7, 12, 22, 0.45)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(255, 255, 255, 0.22)",
            textShadow: "0 1px 8px rgba(0, 0, 0, 0.65)",
          }}
        >
          {hero.badge}
        </p>

        <div
          className="hero-stagger-3"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Link href={hero.primaryCtaHref || "/destinations/"} className="uniway-btn">
            <span>{hero.primaryCtaLabel}</span>
            <span className="uniway-btn-orb">
              <ArrowRight size={15} />
            </span>
          </Link>

          <Link href={hero.secondaryCtaHref || "/packages/"} className="uniway-btn-glass">
            <span>{hero.secondaryCtaLabel}</span>
            <span className="uniway-btn-orb">
              <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </div>

      {/* Scroll Indicator (Desktop only) */}
      <div className="hero-scroll-indicator">
        <span style={{ fontFamily: "var(--font-sans)", fontSize: "10px", letterSpacing: "0.28em", color: "rgba(255, 255, 255, 0.88)", textShadow: "0 1px 6px rgba(0,0,0,0.6)" }}>
          SCROLL
        </span>
        <div style={{ width: "1px", height: "34px", background: "linear-gradient(to bottom, rgba(243, 217, 139, 0.9), transparent)" }} />
      </div>
    </section>
  );
}

export function OurStorySection() {
  const { homePage, siteSettings } = useSiteContent();
  const { story } = homePage;

  return (
    <section
      className="home-grid-section"
      style={{
        position: "relative",
        backgroundColor: "#070B12",
        padding: "var(--section-gap) 24px 0",
        zIndex: 5,
      }}
    >
      <div
        className="our-story-grid"
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1180px",
          margin: "0 auto",
        }}
      >
        <div className="our-story-left">
          <span className="editorial-badge">
            <span className="expertise-pill-dot" />
            {story.badge}
          </span>
          <h2 className="editorial-heading">
            <span>{story.titlePrefix}</span>
            <span className="journey-allura-text" style={{ marginLeft: 0 }}>
              {story.titleScript}
            </span>
          </h2>
          {siteSettings.showGlobe && <GoldenScrollGlobe />}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "14px",
              paddingBottom: "24px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
            }}
          >
            {story.stats.map((st, sIdx) => (
              <div key={`${st.line1}-${sIdx}`}>
                <AnimatedCounter target={st.target} suffix={st.suffix} />
                <div style={{ fontSize: "0.75rem", color: "rgba(247, 245, 239, 0.65)", marginTop: "6px", lineHeight: 1.35 }}>
                  {st.line1}
                  <br />
                  {st.line2}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {story.paragraphs.map((p, idx) => (
              <p key={idx} className="editorial-paragraph">
                {p}
              </p>
            ))}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.86rem", color: "rgba(247, 245, 239, 0.78)" }}>
              <span>Direct 24/7 Care Desk:</span>
              <a href={siteSettings.phoneHref} style={{ color: "#5EEAD4", textDecoration: "none", fontWeight: 600 }}>
                {siteSettings.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

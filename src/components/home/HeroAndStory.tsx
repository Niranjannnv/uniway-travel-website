"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSiteContent } from "@/components/SiteContentContext";
import { usePreloader } from "@/components/PreloaderContext";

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

// High-resolution simplified continental bounding polygons for realistic dot-matrix globe (zero text)
const CONTINENT_POLYGONS: [number, number][][] = [
  // North America
  [[-168, 65], [-140, 70], [-95, 72], [-78, 62], [-55, 52], [-66, 44], [-81, 25], [-90, 21], [-84, 10], [-78, 8], [-93, 15], [-105, 20], [-112, 28], [-124, 40], [-130, 54], [-152, 60]],
  // South America
  [[-78, 10], [-62, 11], [-50, 1], [-35, -6], [-39, -18], [-48, -28], [-58, -38], [-67, -54], [-74, -52], [-72, -35], [-71, -18], [-81, -5]],
  // Europe
  [[-10, 36], [-9, 43], [-2, 48], [3, 52], [10, 58], [22, 69], [42, 67], [55, 62], [58, 50], [40, 44], [28, 41], [18, 40], [12, 44], [3, 42], [-5, 36]],
  // Africa
  [[-17, 15], [-13, 28], [-5, 35], [11, 37], [25, 32], [33, 31], [43, 12], [51, 12], [41, -2], [40, -15], [33, -27], [20, -35], [15, -26], [12, -12], [9, 4], [-8, 5]],
  // Asia & India & SE Asia
  [[34, 36], [42, 42], [58, 48], [68, 68], [105, 74], [140, 70], [170, 66], [160, 54], [142, 44], [130, 35], [122, 31], [114, 22], [108, 12], [103, 1], [98, 12], [90, 22], [80, 13], [77, 8], [72, 20], [67, 24], [56, 26], [48, 29], [36, 30]],
  // Indonesia / Maritime SE Asia
  [[96, 5], [105, -6], [116, -8], [126, -7], [128, 2], [118, 4], [104, 1]],
  // Australia
  [[114, -22], [129, -14], [142, -11], [153, -26], [149, -37], [137, -35], [122, -34], [114, -27]],
];

function pointInPolygon(lon: number, lat: number, poly: [number, number][]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function buildGlobeLandDots() {
  const dots: { lat: number; lon: number }[] = [];
  const total = 2400;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < total; i++) {
    const y = 1 - (i / (total - 1)) * 2;
    const lat = Math.asin(y) * (180 / Math.PI);
    const lon = (((i * goldenAngle * 180) / Math.PI) % 360) - 180;
    if (CONTINENT_POLYGONS.some((poly) => pointInPolygon(lon, lat, poly))) {
      dots.push({ lat, lon });
    }
  }
  return dots;
}

const GLOBE_LAND_DOTS = buildGlobeLandDots();

const GLOBE_NODES = [
  { lat: 9.9, lon: 76.3, primary: true },
  { lat: 25.2, lon: 55.3, primary: false },
  { lat: 3.2, lon: 73.2, primary: false },
  { lat: 13.7, lon: 100.5, primary: false },
  { lat: 21.0, lon: 105.8, primary: false },
  { lat: 1.35, lon: 103.8, primary: false },
  { lat: -8.4, lon: 115.2, primary: false },
  { lat: 27.7, lon: 85.3, primary: false },
  { lat: 7.8, lon: 80.7, primary: false },
  { lat: 34.1, lon: 74.8, primary: false },
];

function ScrollSpinningGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotationRef = useRef({ lon: 76, targetLon: 76, tilt: 0.25 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleScroll = () => {
      rotationRef.current.targetLon = 76 + window.scrollY * 0.2;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    let rafId = 0;
    let ambientOffset = 0;

    const project = (latDeg: number, lonDeg: number, rotLonDeg: number, tiltRad: number, r: number, cx: number, cy: number) => {
      const lat = (latDeg * Math.PI) / 180;
      const lon = ((lonDeg - rotLonDeg) * Math.PI) / 180;
      const cosLat = Math.cos(lat);
      const x0 = cosLat * Math.sin(lon);
      const y0 = Math.sin(lat);
      const z0 = cosLat * Math.cos(lon);

      const cosT = Math.cos(tiltRad);
      const sinT = Math.sin(tiltRad);
      const y1 = y0 * cosT - z0 * sinT;
      const z1 = y0 * sinT + z0 * cosT;

      return {
        x: cx + x0 * r,
        y: cy - y1 * r,
        z: z1,
      };
    };

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = 340;
      if (canvas.width !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      ambientOffset += 0.1;
      rotationRef.current.lon += (rotationRef.current.targetLon + ambientOffset - rotationRef.current.lon) * 0.08;

      const cx = size / 2;
      const cy = size / 2;
      const r = 134;
      const rotLon = rotationRef.current.lon;
      const tilt = rotationRef.current.tilt;

      // Ambient radial glow matching Expertise / Why Uniway backdrop
      const halo = ctx.createRadialGradient(cx, cy, r * 0.55, cx, cy, r * 1.24);
      halo.addColorStop(0, "rgba(20, 184, 166, 0.14)");
      halo.addColorStop(0.5, "rgba(230, 194, 109, 0.08)");
      halo.addColorStop(1, "rgba(7, 11, 18, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Rear half of tilted gold orbital ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.22);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.15, r * 0.34, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = "rgba(230, 194, 109, 0.2)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Deep obsidian-slate glass sphere matching site cards (#101A2A -> #070B12)
      const sphereGrad = ctx.createRadialGradient(cx - r * 0.34, cy - r * 0.34, r * 0.08, cx, cy, r);
      sphereGrad.addColorStop(0, "rgba(22, 36, 56, 0.94)");
      sphereGrad.addColorStop(0.52, "rgba(11, 18, 31, 0.97)");
      sphereGrad.addColorStop(1, "rgba(7, 11, 18, 0.99)");
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Architectural latitude & longitude wireframe
      ctx.lineWidth = 0.65;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = project(lat, lon, rotLon, tilt, r, cx, cy);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = lat === 0 ? "rgba(230, 194, 109, 0.16)" : "rgba(247, 245, 239, 0.08)";
        ctx.stroke();
      }

      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -85; lat <= 85; lat += 5) {
          const p = project(lat, lon, rotLon, tilt, r, cx, cy);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = "rgba(247, 245, 239, 0.065)";
        ctx.stroke();
      }

      // Dotted landmasses in signature Champagne Gold & Warm Ivory (#F3D98B / #F7F5EF)
      for (const dot of GLOBE_LAND_DOTS) {
        const p = project(dot.lat, dot.lon, rotLon, tilt, r, cx, cy);
        if (p.z > -0.05) {
          const alpha = Math.max(0.14, Math.min(0.88, (p.z + 0.12) * 0.8));
          ctx.fillStyle =
            p.z > 0.42
              ? `rgba(243, 217, 139, ${alpha.toFixed(2)})`
              : `rgba(247, 245, 239, ${(alpha * 0.52).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.z > 0.38 ? 1.38 : 0.96, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Dashed golden route arcs matching Why Uniway globe motif
      const origin = GLOBE_NODES[0];
      const pk = project(origin.lat, origin.lon, rotLon, tilt, r, cx, cy);
      for (let i = 1; i < GLOBE_NODES.length; i++) {
        const dest = GLOBE_NODES[i];
        const pd = project(dest.lat, dest.lon, rotLon, tilt, r, cx, cy);
        if (pk.z > 0 && pd.z > 0) {
          const midX = (pk.x + pd.x) / 2;
          const midY = (pk.y + pd.y) / 2;
          const ctrlX = cx + (midX - cx) * 1.3;
          const ctrlY = cy + (midY - cy) * 1.3;

          ctx.save();
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(pk.x, pk.y);
          ctx.quadraticCurveTo(ctrlX, ctrlY, pd.x, pd.y);
          ctx.strokeStyle = "rgba(230, 194, 109, 0.55)";
          ctx.lineWidth = 1.1;
          ctx.stroke();
          ctx.restore();
        }
      }

      // Glowing emerald & gold destination markers (zero text)
      for (const m of GLOBE_NODES) {
        const p = project(m.lat, m.lon, rotLon, tilt, r, cx, cy);
        if (p.z > 0.05) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, m.primary ? 6.5 : 4, 0, Math.PI * 2);
          ctx.fillStyle = m.primary ? "rgba(45, 212, 191, 0.28)" : "rgba(230, 194, 109, 0.24)";
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, m.primary ? 2.8 : 2, 0, Math.PI * 2);
          ctx.fillStyle = m.primary ? "#2DD4BF" : "#E6C26D";
          ctx.fill();
        }
      }

      // Glass rim highlight matching champagne-gold & white card borders
      const rimGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      rimGrad.addColorStop(0, "rgba(243, 217, 139, 0.48)");
      rimGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.16)");
      rimGrad.addColorStop(1, "rgba(45, 212, 191, 0.34)");
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Front half of tilted gold orbital ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.22);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.15, r * 0.34, 0, 0, Math.PI);
      ctx.strokeStyle = "rgba(230, 194, 109, 0.38)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="story-globe-wrap">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ width: "330px", height: "330px", display: "block" }}
      />
    </div>
  );
}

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

          <Link href={hero.secondaryCtaHref || "/destinations/#packages"} className="uniway-btn-glass">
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
          {siteSettings.showGlobe && <ScrollSpinningGlobe />}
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

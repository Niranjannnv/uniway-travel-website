"use client";

import React, { useEffect, useRef } from "react";

interface GlowBarLoaderProps {
  pageReady: boolean;
  reducedMotion: boolean;
  onBeforeExit: () => void;
  onDone: () => void;
}

/**
 * Full-screen Glow Bar Loader (#barloader).
 * - Desktop (>=768px): full white Uniway Travel logo
 * - Mobile (<=767px): white palm & birds mark
 * - Motion: 0->42% in 650ms, holds at 42% until pageReady + min 2s on screen (max <=11s),
 *   42->100% in 550ms ease-in-out with tail fade, 300ms hold, 250ms fade out.
 */
export function GlowBarLoader({
  pageReady,
  reducedMotion,
  onBeforeExit,
  onDone,
}: GlowBarLoaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const pageReadyRef = useRef(pageReady);
  const onBeforeExitRef = useRef(onBeforeExit);
  const onDoneRef = useRef(onDone);

  pageReadyRef.current = pageReady;
  onBeforeExitRef.current = onBeforeExit;
  onDoneRef.current = onDone;

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    const glow = glowRef.current;
    if (!root || !track || !fill || !glow) return;

    const MIN_WAIT_MS = 1200; // 1200 + 550 + 300 + 250 = 2300ms total (>= 2s)
    const MAX_WAIT_MS = 9800; // 9800 + 550 + 300 + 250 = 10900ms total (<= 11s)

    const start = performance.now();
    let finishAt: number | null = null;
    let from = 0;
    let p = 0;
    let rafId = 0;
    let holdTimer: number | undefined;
    let fadeTimer: number | undefined;
    let completed = false;

    const draw = () => {
      const w = track.offsetWidth;
      const a = Math.min(1, Math.max(0, (p - 0.42) / 0.58));
      fill.style.width = `${p * 100}%`;
      fill.style.background = `linear-gradient(90deg, rgba(20,110,245,${1 - a}), #146ef5 35%, #00e5ff)`;
      glow.style.transform = `translateX(${track.getBoundingClientRect().left + p * w}px)`;
      glow.style.opacity = String(Math.min(1, p * 4));
    };

    const startFadeOut = () => {
      if (completed) return;
      completed = true;
      onBeforeExitRef.current();
      root.style.opacity = "0";
      fadeTimer = window.setTimeout(() => {
        onDoneRef.current();
      }, 250);
    };

    if (reducedMotion) {
      p = 1;
      draw();
      holdTimer = window.setTimeout(() => {
        onBeforeExitRef.current();
        onDoneRef.current();
      }, 150);
      return () => {
        if (holdTimer !== undefined) window.clearTimeout(holdTimer);
      };
    }

    const frame = (now: number) => {
      const t = now - start;
      if (finishAt === null) {
        p = 0.42 * (1 - Math.pow(1 - Math.min(1, t / 650), 2.2));
        const loaded = document.readyState === "complete" && pageReadyRef.current;
        if (t >= MAX_WAIT_MS || (loaded && t >= MIN_WAIT_MS)) {
          finishAt = now;
          from = p;
        }
      } else {
        const k = Math.min(1, (now - finishAt) / 550);
        p = from + (1 - from) * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
        if (k === 1) {
          draw();
          holdTimer = window.setTimeout(startFadeOut, 300);
          return;
        }
      }
      draw();
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      if (holdTimer !== undefined) window.clearTimeout(holdTimer);
      if (fadeTimer !== undefined) window.clearTimeout(fadeTimer);
    };
  }, [reducedMotion]);

  return (
    <>
      <script
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html:
            "try{if(sessionStorage.getItem('uniway_intro_seen')==='1'){document.documentElement.setAttribute('data-skip-intro','1');}}catch(e){}",
        }}
      />
      <noscript
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: "<style>#barloader{display:none!important}</style>",
        }}
      />
      <style>{`
        html[data-skip-intro="1"] #barloader {
          display: none !important;
        }
        #barloader {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: #000000;
          overflow: hidden;
          opacity: 1;
          transition: opacity 0.25s ease;
        }
        #barloader .bl-track {
          position: absolute;
          left: 50%;
          top: 50%;
          width: min(286px, 70vw);
          height: 1px;
          transform: translateX(-50%);
          background: #454545;
          overflow: visible;
        }
        #barloader .bl-fill {
          position: absolute;
          left: 0;
          top: -0.5px;
          height: 2px;
          width: 0;
          box-shadow: none;
          overflow: visible;
        }
        #barloader .bl-fill::before,
        #barloader .bl-light {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          background: inherit;
          pointer-events: none;
        }
        #barloader .bl-fill::before {
          top: -2px;
          height: 6px;
          filter: blur(3px);
          opacity: 0.65;
        }
        #barloader .bl-light {
          top: -8px;
          height: 18px;
          filter: blur(10px);
          opacity: 0.22;
        }
        #barloader .bl-fill::after {
          content: "";
          position: absolute;
          right: 0;
          top: -1px;
          width: 45%;
          height: 4px;
          opacity: 0.6;
          background: linear-gradient(90deg, transparent, #00cfff);
          filter: blur(3px);
          pointer-events: none;
        }
        #barloader .bl-logo {
          position: absolute;
          left: 50%;
          bottom: calc(50% + 24px);
          height: auto;
          transform: translateX(-50%);
          pointer-events: none;
          user-select: none;
        }
        #barloader .bl-logo-desktop {
          display: block;
          width: min(286px, 70vw);
        }
        #barloader .bl-logo-mobile {
          display: none;
          width: min(116px, 34vw);
        }
        @media (max-width: 767px) {
          #barloader .bl-logo-desktop {
            display: none;
          }
          #barloader .bl-logo-mobile {
            display: block;
          }
        }
        #barloader .bl-glow {
          position: absolute;
          top: 50%;
          left: 0;
          width: 300px;
          height: 240px;
          margin: -120px 0 0 -180px;
          pointer-events: none;
          background: radial-gradient(
            closest-side,
            rgba(0, 100, 220, 0.17),
            rgba(0, 80, 200, 0.07) 45%,
            transparent
          );
        }
      `}</style>
      <div
        id="barloader"
        ref={rootRef}
        role="progressbar"
        aria-label="Loading Uniway Travel"
      >
        <div className="bl-glow" ref={glowRef} />
        <img
          className="bl-logo bl-logo-desktop"
          alt="Uniway Travel"
          src="/images/loader-logo-desktop.png"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
        <img
          className="bl-logo bl-logo-mobile"
          alt="Uniway Travel"
          src="/images/loader-logo-mobile.png"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
        <div className="bl-track" ref={trackRef}>
          <div className="bl-fill" ref={fillRef}>
            <i className="bl-light" />
          </div>
        </div>
      </div>
    </>
  );
}

interface WelcomeOverlayProps {
  started: boolean;
  bannerImageSrc: string;
  onComplete: () => void;
}

const WELCOME_LETTERS = ["W", "E", "L", "C", "O", "M", "E"];

/**
 * Full-screen WELCOME transition overlay (z-index 99998, right below #barloader).
 * Removed at 2870ms when its bottom-up reveal finishes.
 */
export function WelcomeOverlay({
  started,
  bannerImageSrc,
  onComplete,
}: WelcomeOverlayProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const imageRevealRef = useRef<HTMLDivElement | null>(null);
  const fadeWrapRef = useRef<HTMLDivElement | null>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!started) return;

    const overlay = overlayRef.current;
    const stage = stageRef.current;
    const imageReveal = imageRevealRef.current;
    const fadeWrap = fadeWrapRef.current;
    if (!overlay || !stage || !imageReveal || !fadeWrap) return;

    const animations: Animation[] = [];
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const riseDistance = isMobile ? "13.5vw" : "8.9vw";

    // 0ms: Banner image grows upward from height 0, bottom edge fixed, 1000ms
    animations.push(
      imageReveal.animate([{ height: "0%" }, { height: "100%" }], {
        duration: 1000,
        delay: 0,
        easing: "cubic-bezier(0.4, 0.1, 0, 0.9)",
        fill: "both",
      })
    );

    // Letters rise & fade in from center letter ("C", idx 3) outward, 200ms apart
    WELCOME_LETTERS.forEach((_, idx) => {
      const el = letterRefs.current[idx];
      if (!el) return;
      const distanceFromCenter = Math.abs(idx - 3);
      animations.push(
        el.animate(
          [
            { opacity: 0, transform: `translate3d(0, ${riseDistance}, 0)` },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          {
            duration: 1000,
            delay: distanceFromCenter * 200,
            easing: "cubic-bezier(0.215, 0.61, 0.355, 1)",
            fill: "both",
          }
        )
      );
    });

    // 1570ms: screen closes from bottom upward over 1300ms while text & image move up 62vh
    animations.push(
      overlay.animate(
        [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }],
        {
          duration: 1300,
          delay: 1570,
          easing: "cubic-bezier(0.76, 0.08, 0.3, 1)",
          fill: "both",
        }
      )
    );
    animations.push(
      stage.animate(
        [
          { transform: "translate3d(0, 0, 0)" },
          { transform: "translate3d(0, -62vh, 0)" },
        ],
        {
          duration: 1300,
          delay: 1570,
          easing: "cubic-bezier(0.76, 0.08, 0.3, 1)",
          fill: "both",
        }
      )
    );

    // 1770ms: text and image fade out over 500ms
    animations.push(
      fadeWrap.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 500,
        delay: 1770,
        easing: "ease-out",
        fill: "both",
      })
    );

    const welcomeDoneTimer = window.setTimeout(() => {
      onCompleteRef.current();
    }, 2870);

    return () => {
      window.clearTimeout(welcomeDoneTimer);
      animations.forEach((a) => a.cancel());
    };
  }, [started]);

  return (
    <>
      <style>{`
        .uniway-welcome-overlay {
          position: fixed;
          inset: 0;
          z-index: 99998;
          background-color: #070b12;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: auto;
        }
        .uniway-welcome-bg-photo {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scale(1.04);
          filter: brightness(0.56) saturate(1.12) blur(1.5px);
          pointer-events: none;
          z-index: 0;
        }
        .uniway-welcome-bg-vignette {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 68% 58% at 50% 50%, rgba(7, 11, 18, 0.18) 0%, rgba(7, 11, 18, 0.68) 72%, rgba(7, 11, 18, 0.88) 100%),
            linear-gradient(to bottom, rgba(7, 11, 18, 0.45) 0%, rgba(7, 11, 18, 0.15) 50%, rgba(7, 11, 18, 0.65) 100%);
          pointer-events: none;
          z-index: 0;
        }
        .uniway-welcome-stage {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .uniway-welcome-fade {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .uniway-welcome-img-box {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 25vw;
          height: 21.2vw;
          z-index: 1;
        }
        .uniway-welcome-img-reveal {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 0%;
          overflow: hidden;
          border-radius: 10px;
          box-shadow:
            0 24px 70px rgba(0, 0, 0, 0.72),
            0 0 60px rgba(230, 194, 109, 0.16),
            inset 0 0 0 1px rgba(230, 194, 109, 0.34);
        }
        .uniway-welcome-img {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 21.2vw;
          object-fit: cover;
          display: block;
          filter: brightness(0.84) contrast(1.06);
        }
        .uniway-welcome-img-scrim {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at center,
            rgba(7, 11, 18, 0.42) 0%,
            rgba(7, 11, 18, 0.18) 65%,
            rgba(7, 11, 18, 0.48) 100%
          );
          pointer-events: none;
        }
        .uniway-welcome-title {
          position: relative;
          z-index: 2;
          margin: 0;
          font-family: var(--font-heading);
          font-size: 11.2vw;
          font-weight: 500;
          line-height: 1;
          letter-spacing: 0.04em;
          color: #f7f5ef;
          text-shadow:
            0 10px 38px rgba(7, 11, 18, 0.85),
            0 2px 12px rgba(7, 11, 18, 0.92),
            0 0 28px rgba(230, 194, 109, 0.22);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          user-select: none;
        }
        .uniway-welcome-letter {
          display: inline-block;
          opacity: 0;
          will-change: transform, opacity;
        }
        @media (max-width: 767px) {
          .uniway-welcome-img-box {
            width: 56vw;
            height: 47.4vw;
          }
          .uniway-welcome-img {
            height: 47.4vw;
          }
          .uniway-welcome-title {
            font-size: 17vw;
          }
        }
      `}</style>
      <div
        ref={overlayRef}
        className="uniway-welcome-overlay"
        aria-hidden="true"
      >
        {/* Full-bleed Travel Vista Backdrop */}
        <img
          className="uniway-welcome-bg-photo"
          src="/images/destinations_hero.jpg"
          alt=""
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
        <div className="uniway-welcome-bg-vignette" />

        <div ref={stageRef} className="uniway-welcome-stage">
          <div ref={fadeWrapRef} className="uniway-welcome-fade">
            <div className="uniway-welcome-img-box">
              <div ref={imageRevealRef} className="uniway-welcome-img-reveal">
                <img
                  className="uniway-welcome-img"
                  src={bannerImageSrc}
                  alt=""
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                />
                <div className="uniway-welcome-img-scrim" />
              </div>
            </div>
            <div className="uniway-welcome-title">
              {WELCOME_LETTERS.map((ch, idx) => (
                <span
                  key={`${ch}-${idx}`}
                  ref={(el) => {
                    letterRefs.current[idx] = el;
                  }}
                  className="uniway-welcome-letter"
                >
                  {ch}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/**
 * Animates existing page elements in sync with the WELCOME exit (times from WELCOME start):
 * - 2200ms: banner text & buttons rise 48px and fade in (800ms)
 * - 2250ms: sections below rise 150px and fade in (1000ms, 100ms apart)
 * - 2550ms: header slides down from above and fades in (600ms)
 * Cancels Web Animations on finish and leaves zero styles behind.
 */
export function runPageEntranceAnimations(onAllFinished?: () => void): () => void {
  const animations: Animation[] = [];

  const animateExisting = (
    el: HTMLElement | null,
    keyframes: Keyframe[],
    duration: number,
    delay: number
  ) => {
    if (!el) return;
    const anim = el.animate(keyframes, {
      duration,
      delay,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "both",
    });
    animations.push(anim);
    anim.onfinish = () => {
      anim.cancel();
    };
  };

  // 2200ms: banner text and buttons rise 48px and fade in, 800ms
  const heroTargets = Array.from(
    document.querySelectorAll<HTMLElement>(
      "#top h1, #top .hero-stagger-2, #top .hero-stagger-3"
    )
  );
  heroTargets.forEach((el) => {
    animateExisting(
      el,
      [
        { opacity: 0, transform: "translate3d(0, 48px, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ],
      800,
      2200
    );
  });

  // 2250ms: sections below rise 150px and fade in, 1000ms, 100ms apart
  const belowSections = Array.from(
    document.querySelectorAll<HTMLElement>("main > section:not(#top)")
  ).slice(0, 3);
  belowSections.forEach((sec, idx) => {
    if (idx === 0) {
      sec.classList.add("is-visible");
      sec.querySelectorAll<HTMLElement>(".uniway-text-reveal").forEach((t) => {
        t.classList.add("is-visible");
      });
    }
    animateExisting(
      sec,
      [
        { opacity: 0, transform: "translate3d(0, 150px, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ],
      1000,
      2250 + idx * 100
    );
  });

  // 2550ms: header slides down from above and fades in, 600ms
  const headerEl = document.querySelector<HTMLElement>("header.header-container");
  animateExisting(
    headerEl,
    [
      { opacity: 0, transform: "translate3d(0, -100%, 0)" },
      { opacity: 1, transform: "translate3d(0, 0, 0)" },
    ],
    600,
    2550
  );

  const finishTimer = window.setTimeout(() => {
    onAllFinished?.();
  }, 3500);

  return () => {
    window.clearTimeout(finishTimer);
    animations.forEach((a) => a.cancel());
  };
}

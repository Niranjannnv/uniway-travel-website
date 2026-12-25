"use client";

import React, { useEffect, useId, useRef, useState } from "react";

interface HeroBlueprintBackgroundProps {
  ready?: boolean;
}

const DESKTOP_FLIGHT_PATH =
  "M 70 210 C 110 330, 145 435, 195 470 C 265 518, 360 520, 440 535 C 555 556, 650 618, 745 608 C 865 595, 965 405, 1055 295 C 1125 210, 1210 420, 1285 460 C 1330 484, 1368 455, 1400 418";

const MOBILE_FLIGHT_PATH =
  "M 48 165 C 72 300, 95 475, 132 525 C 185 595, 250 582, 308 575 C 385 566, 435 475, 490 385 C 522 332, 545 315, 572 300";

const DESKTOP_WAYPOINTS = [
  { id: "kerala", x: 195, y: 470, threshold: 0.24 },
  { id: "taj", x: 440, y: 535, threshold: 0.43 },
  { id: "burj", x: 1055, y: 295, threshold: 0.78 },
  { id: "wat", x: 1285, y: 460, threshold: 0.94 },
];

const MOBILE_WAYPOINTS = [
  { id: "kerala", x: 132, y: 525, threshold: 0.36 },
  { id: "taj", x: 308, y: 575, threshold: 0.62 },
  { id: "burj", x: 490, y: 385, threshold: 0.9 },
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Architectural blueprint line-art hero background:
 * - #0a0a0a dark canvas with 1px 4% white grid
 * - Soft warm brand-gold ambient glow behind the artwork
 * - 1px ~25% white outline-only landmarks (Kerala, Taj Mahal, Burj Khalifa, Thai Wat)
 * - Continuous dashed flight-path curve with stroke-dashoffset draw & animated airplane
 * - Responsive: scales down and displays 3 landmarks on mobile
 * - Respects prefers-reduced-motion
 */
export function HeroBlueprintBackground({ ready = true }: HeroBlueprintBackgroundProps) {
  const uid = useId().replace(/:/g, "");
  const desktopMaskId = `flight-mask-desktop-${uid}`;
  const mobileMaskId = `flight-mask-mobile-${uid}`;
  const glowFilterId = `flight-glow-${uid}`;

  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [pathLength, setPathLength] = useState<number>(1800);
  const [planeTransform, setPlaneTransform] = useState<{
    x: number;
    y: number;
    angle: number;
  }>({ x: 70, y: 210, angle: 42 });

  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const mobileMq = window.matchMedia("(max-width: 767px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMedia = () => {
      setIsMobile(mobileMq.matches);
      setReducedMotion(motionMq.matches);
    };
    syncMedia();

    mobileMq.addEventListener("change", syncMedia);
    motionMq.addEventListener("change", syncMedia);
    return () => {
      mobileMq.removeEventListener("change", syncMedia);
      motionMq.removeEventListener("change", syncMedia);
    };
  }, []);

  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;

    const totalLen = pathEl.getTotalLength();
    if (!totalLen || !Number.isFinite(totalLen)) return;
    setPathLength(totalLen);

    const updatePlaneAt = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p));
      const dist = clamped * totalLen;
      const pt = pathEl.getPointAtLength(dist);
      const ahead = pathEl.getPointAtLength(Math.min(totalLen, dist + 2));
      const behind = pathEl.getPointAtLength(Math.max(0, dist - 2));
      const dx = ahead.x - behind.x;
      const dy = ahead.y - behind.y;
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      setPlaneTransform({ x: pt.x, y: pt.y, angle });
    };

    if (reducedMotion) {
      setProgress(1);
      updatePlaneAt(0);
      return;
    }

    if (!ready) {
      setProgress(0);
      updatePlaneAt(0);
      return;
    }

    let rafId = 0;
    let startTime: number | null = null;
    const durationMs = isMobile ? 2800 : 3400;

    // Gentle scroll boost so scrolling right after load accelerates completion smoothly
    const getScrollProgress = () => {
      const heroH = window.innerHeight || 800;
      return Math.max(0, Math.min(1, window.scrollY / (heroH * 0.45)));
    };

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const timeP = Math.min(1, elapsed / durationMs);
      const easedTimeP = easeInOutCubic(timeP);
      const combinedP = Math.min(1, Math.max(easedTimeP, getScrollProgress()));

      setProgress(combinedP);
      updatePlaneAt(combinedP);

      if (combinedP < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isMobile, reducedMotion, ready]);

  const strokeColor = "rgba(255, 255, 255, 0.25)";
  const strokeColorSoft = "rgba(255, 255, 255, 0.17)";
  const strokeColorHorizon = "rgba(255, 255, 255, 0.11)";
  const activeMaskId = isMobile ? mobileMaskId : desktopMaskId;
  const activePathD = isMobile ? MOBILE_FLIGHT_PATH : DESKTOP_FLIGHT_PATH;
  const activeWaypoints = isMobile ? MOBILE_WAYPOINTS : DESKTOP_WAYPOINTS;
  const dashOffset = pathLength * (1 - progress);

  return (
    <div
      aria-hidden="true"
      className="blueprint-hero-bg"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
        backgroundColor: "#0a0a0a",
      }}
    >
      {/* 1px Blueprint Grid (~4% white opacity) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
          backgroundSize: isMobile ? "36px 36px" : "48px 48px",
        }}
      />

      {/* Soft Warm Brand Glow Behind the Artwork (#e6c26d Champagne Gold) */}
      <div
        style={{
          position: "absolute",
          left: isMobile ? "8%" : "14%",
          bottom: isMobile ? "8%" : "10%",
          width: isMobile ? "84%" : "44%",
          height: isMobile ? "42%" : "52%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(230, 194, 109, 0.16) 0%, rgba(212, 169, 75, 0.07) 48%, transparent 74%)",
          filter: "blur(68px)",
          transform: "translateZ(0)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: isMobile ? "4%" : "8%",
          top: isMobile ? "24%" : "18%",
          width: isMobile ? "70%" : "38%",
          height: isMobile ? "44%" : "58%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(243, 217, 139, 0.14) 0%, rgba(230, 194, 109, 0.06) 46%, transparent 74%)",
          filter: "blur(76px)",
          transform: "translateZ(0)",
        }}
      />

      {/* Subtle Dark Center Radial Scrim so Hero Text & Buttons Stay Crisp */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 58% 48% at 50% 48%, rgba(10, 10, 10, 0.72) 0%, rgba(10, 10, 10, 0.25) 68%, transparent 100%)",
        }}
      />

      {/* Inline Blueprint Landmarks & Flight Path SVG */}
      {!isMobile ? (
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMax meet"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            display: "block",
          }}
        >
          <defs>
            <filter id={glowFilterId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <mask id={desktopMaskId} maskUnits="userSpaceOnUse">
              <path
                d={DESKTOP_FLIGHT_PATH}
                fill="none"
                stroke="#ffffff"
                strokeWidth="22"
                strokeLinecap="round"
                strokeDasharray={pathLength}
                strokeDashoffset={dashOffset}
              />
            </mask>
          </defs>

          {/* Subtle Architectural Baseline Horizon */}
          <line
            x1="36"
            y1="678"
            x2="1404"
            y2="678"
            stroke={strokeColorHorizon}
            strokeWidth={1}
            strokeDasharray="3 7"
            vectorEffect="non-scaling-stroke"
          />

          {/* 1. KERALA: Houseboat & Coconut Palms (Left Foreground) */}
          <g
            fill="none"
            stroke={strokeColor}
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Coconut Palm 1 (Left Leaning) */}
            <path d="M 104 678 Q 92 590 76 508" vectorEffect="non-scaling-stroke" />
            <path d="M 111 678 Q 98 590 80 508" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            {/* Fronds Palm 1 */}
            <path d="M 78 508 Q 42 496 22 522" vectorEffect="non-scaling-stroke" />
            <path d="M 78 508 Q 48 476 28 482" vectorEffect="non-scaling-stroke" />
            <path d="M 78 508 Q 74 468 96 458" vectorEffect="non-scaling-stroke" />
            <path d="M 78 508 Q 112 478 134 504" vectorEffect="non-scaling-stroke" />
            <path d="M 78 508 Q 108 508 122 536" vectorEffect="non-scaling-stroke" />
            <path d="M 78 508 Q 52 518 42 544" vectorEffect="non-scaling-stroke" />

            {/* Coconut Palm 2 (Taller Mid-Right) */}
            <path d="M 134 678 Q 146 575 168 474" vectorEffect="non-scaling-stroke" />
            <path d="M 141 678 Q 152 575 172 474" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            {/* Fronds Palm 2 */}
            <path d="M 170 474 Q 134 454 110 474" vectorEffect="non-scaling-stroke" />
            <path d="M 170 474 Q 148 434 128 436" vectorEffect="non-scaling-stroke" />
            <path d="M 170 474 Q 178 430 202 426" vectorEffect="non-scaling-stroke" />
            <path d="M 170 474 Q 208 450 228 476" vectorEffect="non-scaling-stroke" />
            <path d="M 170 474 Q 202 478 216 508" vectorEffect="non-scaling-stroke" />
            <path d="M 170 474 Q 144 484 134 510" vectorEffect="non-scaling-stroke" />
            {/* Coconuts cluster */}
            <circle cx="166" cy="482" r="3" vectorEffect="non-scaling-stroke" />
            <circle cx="174" cy="483" r="3" vectorEffect="non-scaling-stroke" />

            {/* Kettuvallam Houseboat */}
            {/* Upturned Hull & Prods */}
            <path
              d="M 128 634 Q 146 666 176 668 L 288 668 Q 318 666 334 632"
              vectorEffect="non-scaling-stroke"
            />
            <path d="M 128 634 Q 124 622 132 618" vectorEffect="non-scaling-stroke" />
            <path d="M 136 642 L 324 642" vectorEffect="non-scaling-stroke" />
            {/* Thatched Vaulted Canopy */}
            <path
              d="M 164 642 Q 172 586 196 584 L 274 584 Q 298 586 306 642"
              vectorEffect="non-scaling-stroke"
            />
            {/* Secondary Roof & Woven Ribs */}
            <path
              d="M 182 584 Q 194 568 216 568 L 258 568 Q 278 568 286 584"
              vectorEffect="non-scaling-stroke"
            />
            <path d="M 204 584 Q 206 614 206 642" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <path d="M 235 584 Q 235 614 235 642" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <path d="M 266 584 Q 264 614 264 642" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <path d="M 172 612 L 298 612" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            {/* Cabin Windows */}
            <rect x="213" y="618" width="14" height="12" rx="1" vectorEffect="non-scaling-stroke" />
            <rect x="243" y="618" width="14" height="12" rx="1" vectorEffect="non-scaling-stroke" />
            {/* Backwater Ripples */}
            <path d="M 142 678 L 320 678" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <path d="M 162 688 Q 206 685 246 688 T 308 688" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <path d="M 185 696 Q 230 694 275 696" vectorEffect="non-scaling-stroke" stroke={strokeColorHorizon} />
          </g>

          {/* 2. TAJ MAHAL (Mid-Left, Deeper Plane) */}
          <g
            fill="none"
            stroke={strokeColor}
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Raised Plinth */}
            <rect x="364" y="658" width="184" height="20" vectorEffect="non-scaling-stroke" />
            <line x1="352" y1="678" x2="560" y2="678" vectorEffect="non-scaling-stroke" />

            {/* Left Outer Minaret */}
            <path d="M 374 658 L 377 572 L 385 572 L 388 658" vectorEffect="non-scaling-stroke" />
            <line x1="375" y1="628" x2="387" y2="628" vectorEffect="non-scaling-stroke" />
            <line x1="376" y1="600" x2="386" y2="600" vectorEffect="non-scaling-stroke" />
            <path d="M 376 572 Q 381 562 386 572" vectorEffect="non-scaling-stroke" />
            <line x1="381" y1="564" x2="381" y2="556" vectorEffect="non-scaling-stroke" />

            {/* Right Outer Minaret */}
            <path d="M 524 658 L 527 572 L 535 572 L 538 658" vectorEffect="non-scaling-stroke" />
            <line x1="525" y1="628" x2="537" y2="628" vectorEffect="non-scaling-stroke" />
            <line x1="526" y1="600" x2="536" y2="600" vectorEffect="non-scaling-stroke" />
            <path d="M 526 572 Q 531 562 536 572" vectorEffect="non-scaling-stroke" />
            <line x1="531" y1="564" x2="531" y2="556" vectorEffect="non-scaling-stroke" />

            {/* Inner Flank Minarets (Smaller Depth) */}
            <path d="M 402 658 L 404 596 L 410 596 L 412 658" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <path d="M 500 658 L 502 596 L 508 596 L 510 658" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />

            {/* Main Mausoleum Facade */}
            <rect x="412" y="602" width="88" height="56" vectorEffect="non-scaling-stroke" />
            {/* Side Arched Niches */}
            <path d="M 418 658 L 418 634 Q 424 624 430 634 L 430 658" vectorEffect="non-scaling-stroke" />
            <path d="M 418 624 L 418 612 Q 424 606 430 612 L 430 624" vectorEffect="non-scaling-stroke" />
            <path d="M 482 658 L 482 634 Q 488 624 494 634 L 494 658" vectorEffect="non-scaling-stroke" />
            <path d="M 482 624 L 482 612 Q 488 606 494 612 L 494 624" vectorEffect="non-scaling-stroke" />

            {/* Central Pishtaq Frame & Grand Arch */}
            <rect x="436" y="592" width="40" height="66" vectorEffect="non-scaling-stroke" />
            <path d="M 442 658 L 442 622 Q 456 602 470 622 L 470 658" vectorEffect="non-scaling-stroke" />
            <path d="M 449 658 L 449 634 Q 456 624 463 634 L 463 658" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />

            {/* Central Drum & Onion Dome */}
            <rect x="441" y="578" width="30" height="14" vectorEffect="non-scaling-stroke" />
            <path
              d="M 441 578 C 430 564, 434 544, 456 534 C 478 544, 482 564, 471 578"
              vectorEffect="non-scaling-stroke"
            />
            {/* Dome Finial */}
            <line x1="456" y1="534" x2="456" y2="516" vectorEffect="non-scaling-stroke" />
            <circle cx="456" cy="526" r="1.8" vectorEffect="non-scaling-stroke" />

            {/* Flanking Chhatri Domes */}
            <line x1="421" y1="602" x2="421" y2="588" vectorEffect="non-scaling-stroke" />
            <line x1="431" y1="602" x2="431" y2="588" vectorEffect="non-scaling-stroke" />
            <path d="M 419 588 Q 426 575 433 588 Z" vectorEffect="non-scaling-stroke" />
            <line x1="426" y1="578" x2="426" y2="570" vectorEffect="non-scaling-stroke" />

            <line x1="481" y1="602" x2="481" y2="588" vectorEffect="non-scaling-stroke" />
            <line x1="491" y1="602" x2="491" y2="588" vectorEffect="non-scaling-stroke" />
            <path d="M 479 588 Q 486 575 493 588 Z" vectorEffect="non-scaling-stroke" />
            <line x1="486" y1="578" x2="486" y2="570" vectorEffect="non-scaling-stroke" />
          </g>

          {/* 3. BURJ KHALIFA, DUBAI (Mid-Right, Soaring Tall Depth) */}
          <g
            fill="none"
            stroke={strokeColor}
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Base Podium */}
            <path d="M 992 678 L 998 654 L 1112 654 L 1118 678" vectorEffect="non-scaling-stroke" />
            {/* Lower Setbacks */}
            <path d="M 1006 654 L 1012 560 L 1024 560 L 1024 475" vectorEffect="non-scaling-stroke" />
            <path d="M 1104 654 L 1098 560 L 1086 560 L 1086 475" vectorEffect="non-scaling-stroke" />
            {/* Mid Setbacks */}
            <path d="M 1024 475 L 1033 475 L 1033 388 L 1041 388 L 1041 305" vectorEffect="non-scaling-stroke" />
            <path d="M 1086 475 L 1077 475 L 1077 388 L 1069 388 L 1069 305" vectorEffect="non-scaling-stroke" />
            {/* Upper Tapered Tiers */}
            <path d="M 1041 305 L 1047 305 L 1047 228 L 1051 228 L 1051 168" vectorEffect="non-scaling-stroke" />
            <path d="M 1069 305 L 1063 305 L 1063 228 L 1059 228 L 1059 168" vectorEffect="non-scaling-stroke" />
            {/* Needle Spire */}
            <path d="M 1051 168 L 1055 96 L 1059 168" vectorEffect="non-scaling-stroke" />
            <line x1="1055" y1="96" x2="1055" y2="72" vectorEffect="non-scaling-stroke" />

            {/* Vertical Architectural Spine & Structural Ribs */}
            <line x1="1055" y1="168" x2="1055" y2="678" vectorEffect="non-scaling-stroke" />
            <line x1="1038" y1="388" x2="1038" y2="678" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <line x1="1072" y1="388" x2="1072" y2="678" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <line x1="1018" y1="560" x2="1018" y2="678" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <line x1="1092" y1="560" x2="1092" y2="678" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />

            {/* Subtle Horizontal Mechanical Floor Bands */}
            <line x1="1012" y1="596" x2="1098" y2="596" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <line x1="1024" y1="516" x2="1086" y2="516" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <line x1="1033" y1="430" x2="1077" y2="430" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <line x1="1041" y1="346" x2="1069" y2="346" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <line x1="1047" y1="265" x2="1063" y2="265" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
          </g>

          {/* 4. THAI TEMPLE — WAT STYLE (Far-Right) */}
          <g
            fill="none"
            stroke={strokeColor}
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Stepped Terrace Base */}
            <rect x="1176" y="664" width="212" height="14" vectorEffect="non-scaling-stroke" />
            <rect x="1194" y="650" width="176" height="14" vectorEffect="non-scaling-stroke" />

            {/* Flanking Chedi (Bell Stupa Spire on Left) */}
            <path d="M 1184 650 L 1188 612 L 1208 612 L 1212 650" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <path d="M 1188 612 Q 1198 584 1208 612" vectorEffect="non-scaling-stroke" />
            <path d="M 1194 590 L 1198 548 L 1202 590" vectorEffect="non-scaling-stroke" />
            <line x1="1198" y1="548" x2="1198" y2="534" vectorEffect="non-scaling-stroke" />

            {/* Ubosot Sanctuary Columns & Portal */}
            <rect x="1224" y="592" width="116" height="58" vectorEffect="non-scaling-stroke" />
            <line x1="1238" y1="592" x2="1238" y2="650" vectorEffect="non-scaling-stroke" />
            <line x1="1254" y1="592" x2="1254" y2="650" vectorEffect="non-scaling-stroke" />
            <line x1="1310" y1="592" x2="1310" y2="650" vectorEffect="non-scaling-stroke" />
            <line x1="1326" y1="592" x2="1326" y2="650" vectorEffect="non-scaling-stroke" />
            {/* Central Ornate Doorway */}
            <path d="M 1270 650 L 1270 614 L 1282 602 L 1294 614 L 1294 650" vectorEffect="non-scaling-stroke" />

            {/* Multi-Tiered Sweeping Thai Wat Roofs with Chofah Finials */}
            {/* Tier 1 (Lower Wide Sweeping Eaves) */}
            <path
              d="M 1196 594 Q 1230 584 1252 552 L 1312 552 Q 1334 584 1368 594"
              vectorEffect="non-scaling-stroke"
            />
            <path d="M 1196 594 Q 1188 584 1192 574" vectorEffect="non-scaling-stroke" />
            <path d="M 1368 594 Q 1376 584 1372 574" vectorEffect="non-scaling-stroke" />

            {/* Tier 2 (Middle Roof) */}
            <path
              d="M 1218 564 Q 1246 552 1266 516 L 1298 516 Q 1318 552 1346 564"
              vectorEffect="non-scaling-stroke"
            />
            <path d="M 1218 564 Q 1210 554 1214 544" vectorEffect="non-scaling-stroke" />
            <path d="M 1346 564 Q 1354 554 1350 544" vectorEffect="non-scaling-stroke" />

            {/* Tier 3 (Upper Gable & Pediment) */}
            <path
              d="M 1240 532 Q 1264 516 1282 476 Q 1300 516 1324 532"
              vectorEffect="non-scaling-stroke"
            />
            {/* Pediment Inner Triangle */}
            <path d="M 1262 592 L 1282 544 L 1302 592" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />

            {/* Crown Chofah Horn Finials */}
            <path d="M 1282 476 Q 1277 458 1285 446" vectorEffect="non-scaling-stroke" />
            <path d="M 1282 476 Q 1288 462 1292 454" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
          </g>

          {/* Subtle Glowing Aura Under Flight Path */}
          <path
            d={DESKTOP_FLIGHT_PATH}
            fill="none"
            stroke="rgba(230, 194, 109, 0.22)"
            strokeWidth={4}
            strokeDasharray="7 6"
            vectorEffect="non-scaling-stroke"
            filter={`url(#${glowFilterId})`}
            mask={`url(#${activeMaskId})`}
          />

          {/* Primary Continuous Dashed Flight Path */}
          <path
            ref={pathRef}
            d={DESKTOP_FLIGHT_PATH}
            fill="none"
            stroke="rgba(230, 194, 109, 0.72)"
            strokeWidth={1.35}
            strokeDasharray="7 6"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            mask={`url(#${activeMaskId})`}
          />

          {/* Destination Dot Markers */}
          {activeWaypoints.map((wp) => {
            const visible = reducedMotion || progress >= wp.threshold;
            return (
              <g
                key={wp.id}
                style={{
                  opacity: visible ? 1 : 0,
                  transition: reducedMotion ? "none" : "opacity 0.45s ease-out",
                }}
              >
                <circle
                  cx={wp.x}
                  cy={wp.y}
                  r="8"
                  fill="none"
                  stroke="rgba(230, 194, 109, 0.42)"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
                <circle
                  cx={wp.x}
                  cy={wp.y}
                  r="2.8"
                  fill="#f3d98b"
                />
              </g>
            );
          })}

          {/* Blueprint Outline Airplane Following the Path */}
          <g
            transform={`translate(${planeTransform.x}, ${planeTransform.y}) rotate(${planeTransform.angle})`}
            fill="none"
            stroke="rgba(243, 217, 139, 0.92)"
            strokeWidth={1.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M 11 0 L -3 -2.5 L -9 -10 L -11 -10 L -7 -2 L -12 -1.2 L -15 -4.5 L -16.5 -4.5 L -14.5 0 L -16.5 4.5 L -15 4.5 L -12 1.2 L -7 2 L -11 10 L -9 10 L -3 2.5 Z" />
          </g>
        </svg>
      ) : (
        /* MOBILE RESPONSIVE SVG: Scaled down, showing 3 landmarks (Kerala, Taj Mahal, Burj Khalifa) */
        <svg
          viewBox="0 0 600 800"
          preserveAspectRatio="xMidYMax meet"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            display: "block",
          }}
        >
          <defs>
            <filter id={glowFilterId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <mask id={mobileMaskId} maskUnits="userSpaceOnUse">
              <path
                d={MOBILE_FLIGHT_PATH}
                fill="none"
                stroke="#ffffff"
                strokeWidth="22"
                strokeLinecap="round"
                strokeDasharray={pathLength}
                strokeDashoffset={dashOffset}
              />
            </mask>
          </defs>

          <line
            x1="20"
            y1="700"
            x2="580"
            y2="700"
            stroke={strokeColorHorizon}
            strokeWidth={1}
            strokeDasharray="3 6"
            vectorEffect="non-scaling-stroke"
          />

          {/* 1. KERALA: Houseboat & Coconut Palms (Mobile Left) */}
          <g
            fill="none"
            stroke={strokeColor}
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Palm */}
            <path d="M 62 700 Q 52 630 44 574" vectorEffect="non-scaling-stroke" />
            <path d="M 44 574 Q 20 564 8 582" vectorEffect="non-scaling-stroke" />
            <path d="M 44 574 Q 32 548 56 542" vectorEffect="non-scaling-stroke" />
            <path d="M 44 574 Q 72 554 84 574" vectorEffect="non-scaling-stroke" />
            <path d="M 44 574 Q 68 576 76 596" vectorEffect="non-scaling-stroke" />

            <path d="M 88 700 Q 96 632 110 554" vectorEffect="non-scaling-stroke" />
            <path d="M 110 554 Q 84 538 68 552" vectorEffect="non-scaling-stroke" />
            <path d="M 110 554 Q 112 522 136 524" vectorEffect="non-scaling-stroke" />
            <path d="M 110 554 Q 140 542 152 562" vectorEffect="non-scaling-stroke" />

            {/* Houseboat */}
            <path d="M 78 666 Q 92 692 114 692 L 194 692 Q 214 692 226 664" vectorEffect="non-scaling-stroke" />
            <path d="M 84 672 L 220 672" vectorEffect="non-scaling-stroke" />
            <path d="M 104 672 Q 110 628 128 626 L 184 626 Q 200 628 206 672" vectorEffect="non-scaling-stroke" />
            <path d="M 118 626 Q 128 614 146 614 L 168 614 Q 182 614 190 626" vectorEffect="non-scaling-stroke" />
            <rect x="142" y="652" width="12" height="10" rx="1" vectorEffect="non-scaling-stroke" />
            <rect x="164" y="652" width="12" height="10" rx="1" vectorEffect="non-scaling-stroke" />
          </g>

          {/* 2. TAJ MAHAL (Mobile Center) */}
          <g
            fill="none"
            stroke={strokeColor}
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="242" y="684" width="132" height="16" vectorEffect="non-scaling-stroke" />
            <path d="M 250 684 L 252 622 L 258 622 L 260 684" vectorEffect="non-scaling-stroke" />
            <path d="M 356 684 L 358 622 L 364 622 L 366 684" vectorEffect="non-scaling-stroke" />
            <rect x="276" y="644" width="64" height="40" vectorEffect="non-scaling-stroke" />
            <rect x="294" y="636" width="28" height="48" vectorEffect="non-scaling-stroke" />
            <path d="M 299 684 L 299 658 Q 308 644 317 658 L 317 684" vectorEffect="non-scaling-stroke" />
            <rect x="297" y="626" width="22" height="10" vectorEffect="non-scaling-stroke" />
            <path d="M 297 626 C 290 614, 294 600, 308 592 C 322 600, 326 614, 319 626" vectorEffect="non-scaling-stroke" />
            <line x1="308" y1="592" x2="308" y2="578" vectorEffect="non-scaling-stroke" />
          </g>

          {/* 3. BURJ KHALIFA (Mobile Right) */}
          <g
            fill="none"
            stroke={strokeColor}
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M 442 700 L 448 682 L 532 682 L 538 700" vectorEffect="non-scaling-stroke" />
            <path d="M 454 682 L 458 614 L 468 614 L 468 548" vectorEffect="non-scaling-stroke" />
            <path d="M 526 682 L 522 614 L 512 614 L 512 548" vectorEffect="non-scaling-stroke" />
            <path d="M 468 548 L 474 548 L 474 478 L 480 478 L 480 412" vectorEffect="non-scaling-stroke" />
            <path d="M 512 548 L 506 548 L 506 478 L 500 478 L 500 412" vectorEffect="non-scaling-stroke" />
            <path d="M 480 412 L 485 412 L 485 344 L 488 344 L 488 290" vectorEffect="non-scaling-stroke" />
            <path d="M 500 412 L 495 412 L 495 344 L 492 344 L 492 290" vectorEffect="non-scaling-stroke" />
            <path d="M 488 290 L 490 232 L 492 290" vectorEffect="non-scaling-stroke" />
            <line x1="490" y1="232" x2="490" y2="212" vectorEffect="non-scaling-stroke" />
            <line x1="490" y1="290" x2="490" y2="700" vectorEffect="non-scaling-stroke" />
            <line x1="477" y1="478" x2="477" y2="700" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
            <line x1="503" y1="478" x2="503" y2="700" vectorEffect="non-scaling-stroke" stroke={strokeColorSoft} />
          </g>

          {/* Subtle Glowing Aura Under Flight Path */}
          <path
            d={MOBILE_FLIGHT_PATH}
            fill="none"
            stroke="rgba(230, 194, 109, 0.22)"
            strokeWidth={4}
            strokeDasharray="6 6"
            vectorEffect="non-scaling-stroke"
            filter={`url(#${glowFilterId})`}
            mask={`url(#${activeMaskId})`}
          />

          {/* Continuous Dashed Flight Path */}
          <path
            ref={pathRef}
            d={MOBILE_FLIGHT_PATH}
            fill="none"
            stroke="rgba(230, 194, 109, 0.72)"
            strokeWidth={1.3}
            strokeDasharray="6 6"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            mask={`url(#${activeMaskId})`}
          />

          {/* Destination Dot Markers */}
          {activeWaypoints.map((wp) => {
            const visible = reducedMotion || progress >= wp.threshold;
            return (
              <g
                key={wp.id}
                style={{
                  opacity: visible ? 1 : 0,
                  transition: reducedMotion ? "none" : "opacity 0.45s ease-out",
                }}
              >
                <circle
                  cx={wp.x}
                  cy={wp.y}
                  r="7"
                  fill="none"
                  stroke="rgba(230, 194, 109, 0.42)"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
                <circle
                  cx={wp.x}
                  cy={wp.y}
                  r="2.6"
                  fill="#f3d98b"
                />
              </g>
            );
          })}

          {/* Blueprint Outline Airplane */}
          <g
            transform={`translate(${planeTransform.x}, ${planeTransform.y}) rotate(${planeTransform.angle})`}
            fill="none"
            stroke="rgba(243, 217, 139, 0.92)"
            strokeWidth={1.15}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M 10 0 L -2.5 -2.2 L -8 -8.8 L -9.8 -8.8 L -6.2 -1.8 L -10.8 -1 L -13.5 -4 L -14.8 -4 L -13 0 L -14.8 4 L -13.5 4 L -10.8 1 L -6.2 1.8 L -9.8 8.8 L -8 8.8 L -2.5 2.2 Z" />
          </g>
        </svg>
      )}

      {/* Smooth Bottom Vignette to Blend #0a0a0a Hero Into #070B12 Next Section */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: "96px",
          background: "linear-gradient(to bottom, transparent, #070B12)",
        }}
      />
    </div>
  );
}

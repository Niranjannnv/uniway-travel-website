"use client";

import React, { useEffect, useRef } from "react";
import {
  geoDistance,
  geoGraticule10,
  geoInterpolate,
  geoOrthographic,
  geoPath,
} from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldTopo from "@/lib/world-countries-topo.json";

const HOME_COORDS: [number, number] = [76.5, 10];
const DEST_COORDS: [number, number][] = [
  [-74, 40],
  [0, 51],
  [37, 56],
  [139, 36],
  [151, -34],
  [18, -34],
  [55, 25],
  [104, 1],
  [-47, -15],
];

const topology = worldTopo as unknown as Topology<{
  countries: GeometryCollection;
}>;
const LAND_GEO = feature(topology, topology.objects.countries);
const GRID_GEO = geoGraticule10();

export function GoldenScrollGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const projection = geoOrthographic().clipAngle(90);
    const path = geoPath(projection, ctx);

    let width = 340;
    let height = 340;
    let radius = 128;
    let angle = 0;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const box = parent ? Math.min(parent.clientWidth || 340, 360) : 340;
      width = Math.max(260, box);
      height = width;
      radius = width * 0.36;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawDot = (xPos: number, yPos: number, r: number) => {
      ctx.shadowBlur = 14;
      ctx.shadowColor = "#ffc766";
      ctx.fillStyle = "#fff1cc";
      ctx.beginPath();
      ctx.arc(xPos, yPos, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const drawRing = (r: number, tilt: number, t: number) => {
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(tilt);
      ctx.strokeStyle = "rgba(240, 200, 120, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, r, r * 0.3, 0, 0, Math.PI * 2);
      ctx.stroke();
      drawDot(Math.cos(t) * r, Math.sin(t) * r * 0.3, 2.4);
      ctx.restore();
    };

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const target =
        !prefersReduced && maxScroll > 0
          ? (window.scrollY / maxScroll) * 720
          : 0;
      angle += (target - angle) * 0.1;

      const cx = width / 2;
      const cy = height / 2;
      projection
        .translate([cx, cy])
        .scale(radius)
        .rotate([-76 + angle, -18]);

      ctx.clearRect(0, 0, width, height);

      // Subtle golden starfield
      for (let i = 0; i < 42; i++) {
        ctx.fillStyle = `rgba(255, 225, 165, ${0.14 + (i % 5) * 0.08})`;
        ctx.fillRect(
          (i * 137.5) % width,
          (i * i * 53.3) % height,
          i % 11 ? 1 : 2,
          i % 11 ? 1 : 2
        );
      }

      // Outer halo ring
      ctx.strokeStyle = "rgba(255, 225, 170, 0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.08, 0, Math.PI * 2);
      ctx.stroke();

      // Deep blue globe sphere with warm golden glow
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.3,
        cy - radius * 0.3,
        radius * 0.1,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, "#3a5560");
      sphereGrad.addColorStop(1, "#081a27");

      ctx.shadowBlur = 32;
      ctx.shadowColor = "rgba(255, 196, 100, 0.42)";
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      path({ type: "Sphere" });
      ctx.fill();
      ctx.strokeStyle = "#d9b374";
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Graticule grid
      ctx.beginPath();
      path(GRID_GEO);
      ctx.strokeStyle = "rgba(230, 190, 120, 0.12)";
      ctx.lineWidth = 0.6;
      ctx.stroke();

      // Golden metallic continents
      ctx.beginPath();
      path(LAND_GEO);
      const landGrad = ctx.createLinearGradient(
        cx - radius,
        cy - radius,
        cx + radius,
        cy + radius
      );
      landGrad.addColorStop(0, "#e6c083");
      landGrad.addColorStop(0.5, "#b48a55");
      landGrad.addColorStop(1, "#6e5637");
      ctx.fillStyle = landGrad;
      ctx.fill();
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = "rgba(255, 235, 190, 0.75)";
      ctx.stroke();

      // Glowing connection arcs from India
      const centre = projection.invert?.([cx, cy]);
      const isFront = (pt: [number, number]) =>
        centre ? geoDistance(pt, centre) < 1.55 : true;

      DEST_COORDS.forEach((end) => {
        const interp = geoInterpolate(HOME_COORDS, end);
        let pen = false;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const q = interp(i / 60);
          if (!isFront(q)) {
            pen = false;
            continue;
          }
          const s = projection(q);
          if (!s) {
            pen = false;
            continue;
          }
          const k = 1 + 0.2 * Math.sin((Math.PI * i) / 60);
          const xPos = cx + (s[0] - cx) * k;
          const yPos = cy + (s[1] - cy) * k;
          if (pen) {
            ctx.lineTo(xPos, yPos);
          } else {
            ctx.moveTo(xPos, yPos);
          }
          pen = true;
        }
        ctx.strokeStyle = "rgba(255, 214, 140, 0.85)";
        ctx.lineWidth = 1.2;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#ffc766";
        ctx.stroke();
        ctx.shadowBlur = 0;

        if (isFront(end)) {
          const projected = projection(end);
          if (projected) drawDot(projected[0], projected[1], 2.3);
        }
      });

      if (isFront(HOME_COORDS)) {
        const projectedHome = projection(HOME_COORDS);
        if (projectedHome) drawDot(projectedHome[0], projectedHome[1], 4.5);
      }

      drawRing(radius * 1.22, -0.35, angle * 0.03 + 1);
      drawRing(radius * 1.3, 0.25, -angle * 0.02 + 4);

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="story-globe-wrap">
      <canvas
        ref={canvasRef}
        aria-label="Rotating golden globe"
        style={{ width: "340px", maxWidth: "100%", height: "auto", display: "block" }}
      />
    </div>
  );
}

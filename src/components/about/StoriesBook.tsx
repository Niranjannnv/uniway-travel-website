"use client";

import React, { useEffect, useRef } from "react";
import { AboutChapter } from "@/lib/site-schema";

interface StoriesBookProps {
  badge: string;
  titlePrefix: string;
  titleScriptWord: string;
  chapters: AboutChapter[];
}

interface ResolvedFonts {
  head: string;
  sans: string;
  mono: string;
  hand: string;
  date: string;
}

interface PageCanvasEntry {
  canvas: HTMLCanvasElement;
  stale: boolean;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function resolveLoadedFonts(): ResolvedFonts {
  if (typeof document === "undefined") {
    return {
      head: "Georgia, serif",
      sans: "Arial, sans-serif",
      mono: "monospace",
      hand: "cursive",
      date: "cursive",
    };
  }

  const probe = document.createElement("span");
  probe.style.position = "absolute";
  probe.style.visibility = "hidden";
  probe.style.pointerEvents = "none";
  document.body.appendChild(probe);

  const readFont = (cssVar: string, fallback: string) => {
    probe.style.fontFamily = `var(${cssVar}), ${fallback}`;
    return getComputedStyle(probe).fontFamily || fallback;
  };

  const fonts: ResolvedFonts = {
    head: readFont("--font-playfair", 'Canela, Georgia, serif'),
    sans: readFont("--font-inter", '"General Sans", Arial, sans-serif'),
    mono: readFont("--font-jetbrains-mono", "monospace"),
    hand: readFont("--font-reenie-beanie", "cursive"),
    date: readFont("--font-caveat", "cursive"),
  };

  document.body.removeChild(probe);
  return fonts;
}

function wrapLines(g: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = (text || "").split(/\s+/).filter(Boolean);
  if (words.length === 0) return [""];
  const out: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (line && g.measureText(test).width > maxWidth) {
      out.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) out.push(line);
  return out;
}

function drawRoundedRectPath(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radii: number | [number, number, number, number]
) {
  const [tl, tr, br, bl] =
    typeof radii === "number" ? [radii, radii, radii, radii] : radii;
  g.beginPath();
  g.moveTo(x + tl, y);
  g.lineTo(x + w - tr, y);
  g.quadraticCurveTo(x + w, y, x + w, y + tr);
  g.lineTo(x + w, y + h - br);
  g.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
  g.lineTo(x + bl, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - bl);
  g.lineTo(x, y + tl);
  g.quadraticCurveTo(x, y, x + tl, y);
  g.closePath();
}

function paintBookPage(
  entry: PageCanvasEntry,
  chapter: AboutChapter,
  chapterIdx: number,
  totalChapters: number,
  left: boolean,
  PW: number,
  PH: number,
  SC: number,
  phone: boolean,
  photos: (HTMLImageElement | null)[],
  fonts: ResolvedFonts
) {
  const c = entry.canvas;
  const g = c.getContext("2d");
  if (!g) return;

  g.textRendering = "geometricPrecision";
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, c.width, c.height);
  g.setTransform(SC, 0, 0, SC, 0, 0);

  const r = 12;
  g.save();
  drawRoundedRectPath(g, 0, 0, PW, PH, left ? [r, 0, 0, r] : [0, r, r, 0]);
  g.clip();

  const bg = g.createLinearGradient(0, 0, PW, PH);
  if (left) {
    bg.addColorStop(0, "#f5ede0");
    bg.addColorStop(0.5, "#efe7d6");
    bg.addColorStop(1, "#ebe1cc");
  } else {
    bg.addColorStop(0, "#f7f1e3");
    bg.addColorStop(0.5, "#f4eddb");
    bg.addColorStop(1, "#efe5d0");
  }
  g.fillStyle = bg;
  g.fillRect(0, 0, PW, PH);

  const m = phone ? 28 : 30;
  const w = PW - m * 2;

  const drawParagraph = (
    str: string,
    font: string,
    color: string,
    tx: number,
    ty: number,
    lh: number,
    width: number
  ) => {
    g.font = font;
    g.fillStyle = color;
    g.textAlign = "left";
    const lines = wrapLines(g, str, width);
    lines.forEach((line, idx) => {
      g.fillText(line, tx, ty + idx * lh, width);
    });
    return ty + lines.length * lh;
  };

  if (left) {
    // Year
    g.font = `700 ${phone ? 42 : 38}px ${fonts.head}`;
    g.fillStyle = "#0B1928";
    g.textAlign = "left";
    g.fillText(chapter.year || "", m, 56);

    // GPS Coordinates
    const gpsText = chapter.coordinates ? `GPS: ${chapter.coordinates}` : "";
    g.font = `400 11.5px ${fonts.mono}`;
    g.fillStyle = "#5a4a35";
    let y = 80;
    if (phone) {
      g.textAlign = "left";
      g.fillText(gpsText, m, 82);
      y = 108;
    } else {
      g.textAlign = "right";
      g.fillText(gpsText, PW - m, 54);
    }

    // City / Country
    const placeText = `${chapter.city} / ${chapter.country}`.toUpperCase();
    y = drawParagraph(
      placeText,
      `700 ${phone ? 12.5 : 13}px ${fonts.sans}`,
      "#4e4434",
      m,
      y,
      18,
      w
    );

    // Tilted Polaroid Photo Frame
    const top = y + (phone ? 22 : 16);
    const pw = w;
    const ph = phone ? 316 : 262;
    g.save();
    g.translate(m + pw / 2, top + ph / 2);
    g.rotate(-0.015);
    g.shadowColor = "rgba(40, 28, 12, 0.25)";
    g.shadowBlur = (18 * SC) / 2;
    g.shadowOffsetY = (6 * SC) / 2;
    g.fillStyle = "#faf7f0";
    g.fillRect(-pw / 2, -ph / 2, pw, ph);
    g.shadowColor = "transparent";

    const X = -pw / 2 + 9;
    const Y = -ph / 2 + 9;
    const BW = pw - 18;
    const BH = ph - 18;
    g.fillStyle = "#d9cfba";
    g.fillRect(X, Y, BW, BH);

    const img = photos[chapterIdx];
    if (img && img.complete && img.naturalWidth > 0) {
      const ratio = Math.max(BW / img.naturalWidth, BH / img.naturalHeight);
      const sw = BW / ratio;
      const sh = BH / ratio;
      g.drawImage(
        img,
        (img.naturalWidth - sw) / 2,
        (img.naturalHeight - sh) / 2,
        sw,
        sh,
        X,
        Y,
        BW,
        BH
      );
    }
    g.restore();

    // Handwritten caption below photo
    drawParagraph(
      chapter.noteLeft || "",
      `500 ${phone ? 27 : 23}px ${fonts.hand}`,
      "#2b362f",
      m,
      top + ph + 34,
      phone ? 28 : 24,
      w
    );

    // Passport Stamp
    g.save();
    g.translate(PW - m - 82, PH - 46);
    g.rotate(-0.07);
    const stampCol = chapter.stampColor || "#9D7527";
    g.strokeStyle = stampCol;
    g.fillStyle = stampCol;
    g.lineWidth = 2;
    drawRoundedRectPath(g, -82, -23, 164, 46, 7);
    g.stroke();
    g.font = `700 10.5px ${fonts.mono}`;
    g.textAlign = "left";
    g.fillText("UNIWAY PASSPORT", -70, -4);
    g.fillText((chapter.stampText || "").toUpperCase(), -70, 13, 140);
    g.restore();
  } else {
    // Header line: UNIWAY EXPEDITIONS • 0X / 0Y + Date
    g.font = `500 11.5px ${fonts.mono}`;
    g.fillStyle = "#685b47";
    g.textAlign = "left";
    g.fillText(
      `UNIWAY EXPEDITIONS • ${String(chapterIdx + 1).padStart(2, "0")} / ${String(totalChapters).padStart(2, "0")}`,
      m,
      44
    );

    let y: number;
    g.font = `600 19px ${fonts.date}`;
    g.fillStyle = "#5a3d1c";
    if (phone) {
      g.textAlign = "left";
      g.fillText(chapter.date || "", m, 74);
      y = 116;
    } else {
      g.textAlign = "right";
      g.fillText(chapter.date || "", PW - m, 44);
      y = 92;
    }

    // Title
    y = drawParagraph(
      chapter.title || "",
      `600 ${phone ? 27 : 29}px ${fonts.head}`,
      "#0B1928",
      m,
      y,
      34,
      w
    );

    // Subtitle / Action
    y =
      drawParagraph(
        (chapter.action || "").toUpperCase(),
        `700 13.5px ${fonts.sans}`,
        "#9D7527",
        m,
        y - 2,
        20,
        w
      ) + 12;

    // Story body
    y =
      drawParagraph(
        chapter.story || "",
        `400 ${phone ? 17.5 : 15}px ${fonts.sans}`,
        "#2d3830",
        m,
        y,
        phone ? 28 : 24,
        w
      ) + 14;

    // Quote with left gold rule
    g.font = `italic 500 ${phone ? 19 : 16.5}px ${fonts.head}`;
    const qLines = wrapLines(g, chapter.quote || "", w - 18).length;
    const qLh = phone ? 27 : 25;
    g.fillStyle = "#D4A94B";
    g.fillRect(m, y - 18, 2.5, Math.max(24, qLines * qLh));
    drawParagraph(
      chapter.quote || "",
      `italic 500 ${phone ? 19 : 16.5}px ${fonts.head}`,
      "#0B1928",
      m + 16,
      y,
      qLh,
      w - 16
    );

    // Footer dashed divider + handwritten right note + prompt
    const fy = PH - (phone ? 102 : 82);
    g.save();
    g.strokeStyle = "rgba(90, 74, 53, 0.28)";
    g.lineWidth = 1;
    g.setLineDash([4, 3]);
    g.beginPath();
    g.moveTo(m, fy);
    g.lineTo(PW - m, fy);
    g.stroke();
    g.restore();

    drawParagraph(
      chapter.noteRight || "",
      `500 ${phone ? 25 : 21.5}px ${fonts.hand}`,
      "#2b362f",
      m,
      fy + 26,
      22,
      phone ? w : w * 0.62
    );

    g.font = `600 10.5px ${fonts.mono}`;
    g.fillStyle = "#685b47";
    g.textAlign = "right";
    g.fillText(
      chapterIdx < totalChapters - 1 ? "SCROLL ↓ TURN PAGE" : "CHAPTER COMPLETE",
      PW - m,
      PH - (phone ? 18 : 32)
    );
  }

  g.restore();
  entry.stale = true;
}

export function StoriesBook({
  badge,
  titlePrefix,
  titleScriptWord,
  chapters,
}: StoriesBookProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const coverRef = useRef<HTMLCanvasElement | null>(null);
  const pagesRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const cv = coverRef.current;
    const gc = pagesRef.current;
    if (!section || !stage || !cv || !gc || chapters.length === 0) return;

    const x = cv.getContext("2d");
    const gl = gc.getContext("webgl", { antialias: true, alpha: true });
    if (!x) return;
    if (!gl) {
      // Fallback: draw current spread directly onto 2D canvas if WebGL is unavailable
      const fallbackFont = resolveLoadedFonts();
      const dprFallback = Math.min(window.devicePixelRatio || 1, 2);
      const vwFallback = stage.clientWidth;
      const vhFallback = stage.clientHeight;
      cv.width = Math.round(vwFallback * dprFallback);
      cv.height = Math.round(vhFallback * dprFallback);
      const fallbackEntry: PageCanvasEntry = {
        canvas: document.createElement("canvas"),
        stale: true,
      };
      fallbackEntry.canvas.width = 600;
      fallbackEntry.canvas.height = 570;
      paintBookPage(fallbackEntry, chapters[0], 0, chapters.length, false, 600, 570, 1, true, [], fallbackFont);
      x.setTransform(dprFallback, 0, 0, dprFallback, 0, 0);
      x.drawImage(fallbackEntry.canvas, Math.max(0, (vwFallback - 420) / 2), 130, Math.min(420, vwFallback - 32), 400);
      return;
    }

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = chapters.length;
    const fonts = resolveLoadedFonts();

    let vw = 0;
    let vh = 0;
    let dpr = 1;
    let W = 0;
    let H = 0;
    let cx = 0;
    let cy = 0;
    let phone = false;
    let PW = 600;
    let PH = 570;
    let SC = 1;
    let pages: PageCanvasEntry[] = [];
    let spread = 0;
    let turn: { from: number; t: number } | null = null;
    let side = 1;
    let dirty = true;
    let shown: number | null = null;
    let builtKey = "";
    let rafId = 0;
    let destroyed = false;

    const textures = new Map<HTMLCanvasElement, WebGLTexture>();
    const photos: (HTMLImageElement | null)[] = chapters.map((ch, idx) => {
      if (!ch.photo) return null;
      const img = new Image();
      img.onload = () => {
        if (destroyed) return;
        const leftEntry = pages[idx * 2];
        if (leftEntry) {
          paintBookPage(leftEntry, ch, idx, N, true, PW, PH, SC, phone, photos, fonts);
        }
        dirty = true;
      };
      img.src = ch.photo;
      return img;
    });

    const compileShader = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const prog = gl.createProgram();
    const vs = compileShader(
      gl.VERTEX_SHADER,
      `
      attribute vec3 pos;
      attribute vec2 uv;
      attribute float ang;
      uniform vec2 view, centre;
      uniform float dist, depth;
      varying vec2 T;
      varying float A, X;
      void main() {
        float w = (dist - pos.z) / dist;
        vec2 s = centre + pos.xy / w;
        gl_Position = vec4((s.x / view.x * 2.0 - 1.0) * w, (1.0 - s.y / view.y * 2.0) * w, (-pos.z / depth) * w, w);
        T = uv;
        A = ang;
        X = pos.x;
      }`
    );
    const fs = compileShader(
      gl.FRAGMENT_SHADER,
      `
      precision mediump float;
      uniform sampler2D front, back;
      uniform float shadowAt, shadowW, shadowPow;
      varying vec2 T;
      varying float A, X;
      void main() {
        bool f = cos(A) >= 0.0;
        vec4 p = f ? texture2D(front, T) : texture2D(back, vec2(1.0 - T.x, T.y));
        if (p.a < 0.5) discard;
        float n = f ? 1.0 : -1.0;
        float lit = dot(vec2(-sin(A), cos(A)) * n, normalize(vec2(-0.3, 0.95)));
        vec3 c = p.rgb * mix(vec3(0.62, 0.57, 0.5), vec3(1.02), clamp(lit * 0.8 + 0.26, 0.0, 1.0));
        c *= 1.0 - 0.46 * exp(-T.x * 24.0);
        c *= 1.0 - shadowPow * max(0.0, 1.0 - abs(X - shadowAt) / shadowW);
        gl_FragColor = vec4(c, 1.0);
      }`
    );

    if (!prog || !vs || !fs) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.enable(gl.DEPTH_TEST);

    const COLS = 80;
    const ROWS = 40;
    const data = new Float32Array((COLS + 1) * (ROWS + 1) * 6);
    const indices: number[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const a = r * (COLS + 1) + c;
        const b = a + COLS + 1;
        indices.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }

    const indexBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

    const vertexBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuf);

    const attribs: [string, number, number][] = [
      ["pos", 3, 0],
      ["uv", 2, 3],
      ["ang", 1, 5],
    ];
    attribs.forEach(([name, count, offset]) => {
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, count, gl.FLOAT, false, 24, offset * 4);
    });

    const U = (name: string) => gl.getUniformLocation(prog, name);
    gl.uniform1i(U("front"), 0);
    gl.uniform1i(U("back"), 1);

    const bindTex = (entry: PageCanvasEntry) => {
      let t = textures.get(entry.canvas);
      if (!t) {
        t = gl.createTexture() || undefined;
        if (!t) return;
        textures.set(entry.canvas, t);
        entry.stale = true;
      }
      gl.bindTexture(gl.TEXTURE_2D, t);
      if (entry.stale) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, entry.canvas);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        entry.stale = false;
      }
    };

    const drawLeaf = (
      angleFn: (u: number, v: number) => number,
      front: PageCanvasEntry,
      back: PageCanvasEntry,
      lift: number,
      shadow?: { at: number; w: number; p: number }
    ) => {
      const ds = W / COLS;
      for (let r = 0; r <= ROWS; r++) {
        const v = r / ROWS;
        let px = 0;
        let pz = lift;
        for (let c = 0; c <= COLS; c++) {
          const u = c / COLS;
          const a = angleFn(Math.max(0, u - 0.5 / COLS), v);
          if (c > 0) {
            px += Math.cos(a) * ds;
            pz += Math.sin(a) * ds;
          }
          data.set([px, (v - 0.5) * H, pz, u, v, a], (r * (COLS + 1) + c) * 6);
        }
      }
      gl.activeTexture(gl.TEXTURE0);
      bindTex(front);
      gl.activeTexture(gl.TEXTURE1);
      bindTex(back);
      gl.uniform1f(U("shadowPow"), shadow ? shadow.p : 0);
      gl.uniform1f(U("shadowAt"), shadow ? shadow.at : 0);
      gl.uniform1f(U("shadowW"), shadow ? shadow.w : 1);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    };

    const gutter = (u: number, s: number) =>
      (s > 0 ? 0.2 : 0.26) * Math.exp(-u / (s > 0 ? 0.09 : 0.06));
    const restR = (u: number) => gutter(u, 1);
    const restL = (u: number) => Math.PI - gutter(u, -1);
    const turning = (t: number) => (u: number, v: number) => {
      const tv = clamp01(t + 0.3 * Math.sin(Math.PI * t) * (v - 0.5));
      const curl = Math.sin(Math.PI * tv) * (1.5 - 0.9 * v) * (1 - 0.35 * tv);
      return Math.max(
        -0.02,
        Math.min(
          Math.PI + 0.02,
          (1 - tv) * restR(u) + tv * restL(u) - curl * Math.pow(u, 2.3 - 1.1 * v)
        )
      );
    };

    const makePage = (idx: number, left: boolean): PageCanvasEntry => {
      const c = document.createElement("canvas");
      c.width = Math.round(PW * SC);
      c.height = Math.round(PH * SC);
      const entry: PageCanvasEntry = { canvas: c, stale: true };
      paintBookPage(entry, chapters[idx], idx, N, left, PW, PH, SC, phone, photos, fonts);
      return entry;
    };

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = stage.clientWidth;
      vh = stage.clientHeight;
      cv.width = gc.width = Math.round(vw * dpr);
      cv.height = gc.height = Math.round(vh * dpr);
      phone = vw < 700;
      PW = phone ? 420 : 600;
      PH = phone ? 700 : 570;

      const head = stage.querySelector<HTMLElement>(".sb-head");
      const top = head ? head.offsetTop + head.offsetHeight + 14 : 92;
      const room = Math.max(240, vh - top - 22);
      H = phone
        ? Math.min(room, (vw * 0.9 * PH) / PW)
        : Math.min(room, ((vw * 0.94) / 2) * (PH / PW), 650);
      W = (H * PW) / PH;
      cy = top + room / 2;
      cx = vw / 2;
      SC = Math.max(1, Math.min(2.4, ((H * dpr) / PH) * 1.25));

      const key = `${phone}:${SC.toFixed(1)}`;
      if (key !== builtKey) {
        textures.forEach((t) => gl.deleteTexture(t));
        textures.clear();
        pages = chapters.flatMap((_, idx) => [makePage(idx, true), makePage(idx, false)]);
        builtKey = key;
      }
      dirty = true;
    };

    const drawCover = () => {
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.clearRect(0, 0, vw, vh);
      const m = Math.max(10, H * 0.03);
      x.save();
      x.shadowColor = "rgba(0,0,0,0.65)";
      x.shadowBlur = 40;
      x.shadowOffsetY = 18;
      x.fillStyle = "#0b1628";
      drawRoundedRectPath(x, cx - W - m, cy - H / 2 - m, W * 2 + m * 2, H + m * 2, 18);
      x.fill();
      x.restore();
      x.strokeStyle = "rgba(130, 155, 195, 0.28)";
      x.lineWidth = 1;
      drawRoundedRectPath(x, cx - W - m, cy - H / 2 - m, W * 2 + m * 2, H + m * 2, 18);
      x.stroke();
    };

    const draw = () => {
      if (pages.length < N * 2) return;
      drawCover();
      gl.viewport(0, 0, gc.width, gc.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(U("view"), vw, vh);
      gl.uniform2f(U("centre"), cx, cy);
      gl.uniform1f(U("dist"), W * 3.6);
      gl.uniform1f(U("depth"), W * 2);

      const L = (s: number) => pages[s * 2];
      const R = (s: number) => pages[s * 2 + 1];

      if (!turn) {
        drawLeaf(restL, L(spread), L(spread), 0);
        drawLeaf(restR, R(spread), R(spread), 0);
        return;
      }

      const s = turn.from;
      const t = turn.t;
      const k = Math.sin(Math.PI * t);
      let tip = 0;
      const mid = turning(t);
      for (let i = 0; i < 30; i++) {
        tip += (Math.cos(mid((i + 0.5) / 30, 0.6)) * W) / 30;
      }
      const sh = { at: tip * 0.9, w: W * 0.3 * k + 8, p: 0.3 * k };
      drawLeaf(restL, L(s), L(s), 0, sh);
      drawLeaf(restR, R(s + 1), R(s + 1), 0, sh);
      drawLeaf(mid, R(s), L(s + 1), 1.5);
    };

    const progress = () => {
      const r = section.getBoundingClientRect();
      return clamp01(-r.top / Math.max(1, r.height - stage.clientHeight));
    };

    const PATH: [number, number, number][] = [];
    for (let i = 0; i < N; i++) {
      if (i > 0) PATH.push([1.5, i, -1]);
      PATH.push([0.5, i, -1], [0.8, i, 1], [0.6, i, 1]);
    }
    const TOTAL = PATH.reduce((acc, item) => acc + item[0], 0);

    const show = (p: number) => {
      let u: number;
      if (phone) {
        let left = p * TOTAL;
        let pu = 0;
        let pc = -1;
        u = N - 1;
        side = 1;
        for (const [len, nu, nc] of PATH) {
          if (left <= len) {
            const k = clamp01(left / len);
            u = pu + (nu - pu) * k;
            side = pc + (nc - pc) * k * k * (3 - 2 * k);
            break;
          }
          left -= len;
          pu = nu;
          pc = nc;
        }
        cx = vw / 2 - side * (W / 2);
      } else {
        u = p * (N - 1);
        cx = vw / 2;
      }

      const i = Math.min(Math.max(0, N - 2), Math.floor(u));
      let t = clamp01(phone ? u - i : (u - i - 0.15) / 0.7);
      if (still) t = t < 0.5 ? 0 : 1;

      if (t <= 0) {
        spread = i;
        turn = null;
      } else if (t >= 1) {
        spread = Math.min(N - 1, i + 1);
        turn = null;
      } else {
        turn = { from: i, t };
      }
      dirty = true;
    };

    const tick = () => {
      if (destroyed) return;
      const goal = progress();
      if (shown === null) shown = goal;
      if (Math.abs(goal - shown) > 0.0001) {
        shown += (goal - shown) * 0.16;
        if (Math.abs(goal - shown) < 0.0004) shown = goal;
        show(shown);
      }
      if (dirty) {
        draw();
        dirty = false;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onResize = () => {
      size();
      show(shown ?? progress());
    };
    window.addEventListener("resize", onResize);

    const fontsReady =
      typeof document !== "undefined" && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    Promise.race([
      fontsReady,
      new Promise<void>((resolve) => window.setTimeout(resolve, 1200)),
    ]).then(() => {
      if (destroyed) return;
      const refreshedFonts = resolveLoadedFonts();
      Object.assign(fonts, refreshedFonts);
      builtKey = "";
      size();
      shown = progress();
      show(shown);
      rafId = requestAnimationFrame(tick);
    });

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      textures.forEach((t) => gl.deleteTexture(t));
      textures.clear();
      if (indexBuf) gl.deleteBuffer(indexBuf);
      if (vertexBuf) gl.deleteBuffer(vertexBuf);
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      gl.deleteProgram(prog);
    };
  }, [chapters]);

  return (
    <section
      id="storybook"
      ref={sectionRef}
      data-no-reveal="true"
      className="uniway-storybook-section"
    >
      <style>{`
        .uniway-storybook-section {
          position: relative;
          height: 600vh;
          background-color: #070b12;
        }
        @media (max-width: 699px) {
          .uniway-storybook-section {
            height: 1100vh;
          }
        }
        .uniway-sb-stage {
          position: sticky;
          top: 0;
          height: 100vh;
          height: 100svh;
          overflow: hidden;
          background:
            linear-gradient(rgba(120, 150, 200, 0.06) 1px, transparent 1px) 0 0 / 100% 90px,
            linear-gradient(90deg, rgba(120, 150, 200, 0.06) 1px, transparent 1px) 0 0 / 90px 100%,
            #070b12;
        }
        .uniway-sb-head {
          position: relative;
          z-index: 3;
          padding-top: 76px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          pointer-events: none;
        }
        @media (max-width: 767px) {
          .uniway-sb-head {
            padding-top: 72px;
          }
        }
        .uniway-sb-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          pointer-events: none;
        }
      `}</style>

      <div ref={stageRef} className="uniway-sb-stage">
        <div className="sb-head uniway-sb-head">
          <span className="editorial-badge" style={{ alignSelf: "center", marginBottom: "4px" }}>
            <span className="expertise-pill-dot" />
            {badge}
          </span>
          <h2
            className="editorial-heading"
            style={{
              alignItems: "center",
              textAlign: "center",
              margin: 0,
              fontSize: "clamp(1.6rem, 2.8vw, 2.35rem)",
            }}
          >
            <span>
              {titlePrefix}{" "}
              <span className="journey-allura-text" style={{ marginLeft: "4px" }}>
                {titleScriptWord}
              </span>
            </span>
          </h2>
        </div>

        <canvas ref={coverRef} id="sb-cover" className="uniway-sb-canvas" />
        <canvas ref={pagesRef} id="sb-pages" className="uniway-sb-canvas" aria-hidden="true" />
      </div>

      {/* Screen-reader / crawler accessible milestone copy */}
      <div className="sr-only">
        {chapters.map((ch, idx) => (
          <article key={`${ch.year}-${idx}`}>
            <h3>{ch.year} — {ch.title}</h3>
            <p>{ch.city}, {ch.country} ({ch.date})</p>
            <p>{ch.story}</p>
            <blockquote>{ch.quote}</blockquote>
          </article>
        ))}
      </div>
    </section>
  );
}

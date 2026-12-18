"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eyebrow } from "./ui/Eyebrow";
import { PillButton } from "./ui/PillButton";
import { Star, LogoMark, ArrowRight, CircleDot } from "./Icons";
import { scrollToId } from "@/lib/lenis";

interface HeroProps {
  ready: boolean;
  onOpenContact: () => void;
}

const carouselItems = [
  { caption: "Full Stack Engineering", title: "Scalable monorepo & APIs." },
  { caption: "Modern Frontend", title: "React, Next.js & Tailwind." },
  { caption: "Backend & Systems", title: "Node.js, PostgreSQL & Prisma." },
];

const partners = [
  "E-works",
  "British College",
  "TechAxis",
  "HIDCL",
  "JobAxle",
  "e-booking",
  "Leeds Beckett",
];

export function Hero({ ready, onOpenContact }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  // LiquidReveal Canvas Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let radius = 143;
    const brushRadius = 143;
    const decay = 0.016;

    // Reveal image painted by cursor
    const revealImg = new Image();
    revealImg.src = "/images/vision-color-white.jpg";
    let imgLoaded = false;

    const coverCanvas = document.createElement("canvas");
    const coverCtx = coverCanvas.getContext("2d");

    const brushCanvas = document.createElement("canvas");
    const brushCtx = brushCanvas.getContext("2d");

    function updateCover() {
      if (!imgLoaded || !coverCtx || width === 0 || height === 0) return;
      coverCanvas.width = width;
      coverCanvas.height = height;

      const imgRatio = revealImg.width / revealImg.height;
      const canvasRatio = width / height;
      let renderW = width;
      let renderH = height;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        renderH = width / imgRatio;
        offsetY = (height - renderH) / 2;
      } else {
        renderW = height * imgRatio;
        offsetX = (width - renderW) / 2;
      }

      coverCtx.clearRect(0, 0, width, height);
      coverCtx.drawImage(revealImg, offsetX, offsetY, renderW, renderH);
    }

    revealImg.onload = () => {
      imgLoaded = true;
      updateCover();
    };

    function updateSize() {
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.round(rect.width * dpr);
      height = Math.round(rect.height * dpr);

      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      radius = brushRadius * dpr;
      const diam = Math.ceil(radius * 2);
      brushCanvas.width = diam;
      brushCanvas.height = diam;

      updateCover();
    }

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);
    updateSize();

    const points: { x: number; y: number }[] = [];
    let lastPoint: { x: number; y: number } | null = null;
    let idle = 0;
    let animId: number;

    function onPointerMove(e: PointerEvent) {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      if (
        clientX < -brushRadius ||
        clientX > rect.width + brushRadius ||
        clientY < -brushRadius ||
        clientY > rect.height + brushRadius
      ) {
        lastPoint = null;
        return;
      }

      const canvasX = clientX * dpr;
      const canvasY = clientY * dpr;

      if (!lastPoint) {
        points.push({ x: canvasX, y: canvasY });
        lastPoint = { x: canvasX, y: canvasY };
        return;
      }

      const dx = canvasX - lastPoint.x;
      const dy = canvasY - lastPoint.y;
      const dist = Math.hypot(dx, dy);
      const step = Math.max(radius * 0.3, 1);
      const n = Math.min(Math.ceil(dist / step), 60);

      for (let i = 1; i <= n; i++) {
        points.push({
          x: lastPoint.x + (dx * i) / n,
          y: lastPoint.y + (dy * i) / n,
        });
      }

      lastPoint = { x: canvasX, y: canvasY };
    }

    function stamp(x: number, y: number) {
      if (!brushCtx || !coverCtx || !ctx) return;
      const diam = Math.ceil(radius * 2);
      const c = diam / 2;

      brushCtx.clearRect(0, 0, diam, diam);
      brushCtx.globalCompositeOperation = "source-over";

      const grad = brushCtx.createRadialGradient(c, c, 0, c, c, radius);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.55, "rgba(255,255,255,0.82)");
      grad.addColorStop(1, "rgba(255,255,255,0)");

      brushCtx.fillStyle = grad;
      brushCtx.beginPath();
      brushCtx.arc(c, c, radius, 0, Math.PI * 2);
      brushCtx.fill();

      brushCtx.globalCompositeOperation = "source-in";
      brushCtx.drawImage(
        coverCanvas,
        x - c,
        y - c,
        diam,
        diam,
        0,
        0,
        diam,
        diam
      );

      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(brushCanvas, x - c, y - c);
    }

    function tick() {
      if (!ctx) return;

      const drawing = points.length > 0;
      if (drawing) {
        idle = 0;
      } else {
        idle++;
      }

      if (idle < 120) {
        const fade = drawing ? decay : Math.min(decay + idle * 0.004, 0.5);
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = `rgba(0,0,0,${fade})`;
        ctx.fillRect(0, 0, width, height);

        if (drawing && imgLoaded) {
          for (let i = 0; i < points.length; i++) {
            stamp(points[i].x, points[i].y);
          }
          points.length = 0;
        }
      } else if (idle === 120) {
        ctx.clearRect(0, 0, width, height);
      }

      animId = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    animId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
    };
  }, []);

  const nextCarousel = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCarouselIndex((prev) => (prev + 1) % carouselItems.length);
  };

  const prevCarousel = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCarouselIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  const currentItem = carouselItems[carouselIndex];

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative isolate overflow-hidden rounded-b-[2rem] bg-[#c9c9c9]"
    >
      {/* A) LiquidReveal full-bleed background */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/vision-mono-white.jpg"
          alt="Vision Kunwar"
          className="absolute inset-0 w-full h-full object-cover object-[75%_center] sm:object-center"
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
      </div>

      {/* B) Legibility vignette */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-white/35 via-transparent to-white/35" />

      {/* C) Brand watermark */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-28 z-[1] text-center select-none text-watermark text-white/40 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          ready ? "opacity-40 translate-y-0" : "opacity-0 translate-y-5"
        }`}
        style={{ transitionDelay: ready ? "300ms" : "0ms" }}
      >
        VISION
      </div>

      {/* D) Content grid */}
      <div className="shell relative z-20 flex flex-col gap-8 pt-28 pb-20 px-5 sm:px-8 lg:grid lg:min-h-[100lvh] lg:grid-cols-12 lg:gap-10 lg:pt-36 lg:pb-28 lg:items-center">
        {/* Left column */}
        <div className="lg:col-span-7 flex flex-col gap-7">
          {/* Eyebrow */}
          <div
            className={`transition-all duration-700 ease-out ${
              ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2.5"
            }`}
            style={{ transitionDelay: ready ? "200ms" : "0ms" }}
          >
            <Eyebrow tone="dark">Full Stack Software Engineer</Eyebrow>
          </div>

          {/* H1 line reveal */}
          <h1 className="max-w-[18ch] text-4xl sm:text-5xl md:text-6xl font-semibold leading-[0.98] tracking-[-0.02em] text-[#111111]">
            <span className="reveal-line-clip">
              <span
                className={`reveal-line-inner ${ready ? "active" : ""}`}
                style={{ transitionDelay: ready ? "250ms" : "0ms" }}
              >
                Bold ideas,
              </span>
            </span>
            <span className="reveal-line-clip">
              <span
                className={`reveal-line-inner ${ready ? "active" : ""}`}
                style={{ transitionDelay: ready ? "370ms" : "0ms" }}
              >
                shipped with
              </span>
            </span>
            <span className="reveal-line-clip">
              <span
                className={`reveal-line-inner ${ready ? "active" : ""}`}
                style={{ transitionDelay: ready ? "490ms" : "0ms" }}
              >
                quiet precision
              </span>
            </span>
          </h1>

          {/* Rating row */}
          <div
            className={`flex items-center gap-3 transition-all duration-700 ease-out ${
              ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
            style={{ transitionDelay: ready ? "650ms" : "0ms" }}
          >
            <div className="flex items-center gap-1 text-[#b15f2c]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-sm font-medium text-[#111111]/70">
              2+ years production experience • SaaS & Enterprise
            </span>
          </div>

          {/* CTA row */}
          <div
            className={`flex flex-wrap gap-3 transition-all duration-700 ease-out ${
              ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
            style={{ transitionDelay: ready ? "750ms" : "0ms" }}
          >
            <PillButton
              variant="dark"
              arrow="right"
              onClick={onOpenContact}
            >
              Let&apos;s Talk
            </PillButton>
            <PillButton
              variant="outline"
              arrow="none"
              onClick={() => scrollToId("works")}
            >
              View Work
            </PillButton>
          </div>
        </div>

        {/* Right column */}
        <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-8">
          {/* HeroCard Carousel */}
          <div
            className={`w-full max-w-[24rem] lg:max-w-[19rem] rounded-[1.25rem] bg-white/70 p-2 shadow-sm ring-1 ring-[#e6e5e2]/70 backdrop-blur-xl transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              ready
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-4 scale-96"
            }`}
            style={{ transitionDelay: ready ? "400ms" : "0ms" }}
          >
            <div
              onClick={() => nextCarousel()}
              className="flex gap-2 cursor-pointer rounded-[0.875rem] group"
              title="Click to next"
            >
              {/* Left icon tile */}
              <div className="aspect-square w-24 rounded-[0.875rem] bg-[#0a0a0a] text-white flex items-center justify-center shrink-0">
                <LogoMark className="w-8 h-8 text-[#cf8047] transition-transform duration-300 group-hover:scale-110" />
              </div>

              {/* Right content panel */}
              <div className="flex-1 rounded-[0.875rem] bg-[#f1f0ee]/70 p-3 flex flex-col justify-between">
                <div className="relative min-h-[3.25rem]">
                  <span className="text-[0.65rem] font-medium uppercase tracking-wider text-[#111111]/45 block">
                    {currentItem.caption}
                  </span>
                  <h4 className="max-w-[10rem] text-sm font-semibold leading-[1.35] text-[#111111] mt-0.5">
                    {currentItem.title}
                  </h4>
                </div>

                {/* Bottom row: indicators & prev/next */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1.5">
                    {carouselItems.map((_, i) => (
                      <span
                        key={i}
                        className={`h-1 rounded-full transition-all duration-300 ${
                          i === carouselIndex
                            ? "w-4 bg-[#111111]/70"
                            : "w-1.5 bg-[#111111]/20"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={prevCarousel}
                      aria-label="Previous item"
                      className="w-7 h-7 rounded-full bg-white text-[#111111]/70 ring-1 ring-[#e6e5e2] flex items-center justify-center hover:text-[#111111] transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                    </button>
                    <button
                      onClick={nextCarousel}
                      aria-label="Next item"
                      className="w-7 h-7 rounded-full bg-white text-[#111111]/70 ring-1 ring-[#e6e5e2] flex items-center justify-center hover:text-[#111111] transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Partners */}
          <div
            className={`w-full max-w-[24rem] lg:max-w-[19rem] transition-all duration-700 ease-out ${
              ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3.5"
            }`}
            style={{ transitionDelay: ready ? "550ms" : "0ms" }}
          >
            <div className="mb-3 text-xs font-medium text-[#111111]/45 text-left lg:text-right">
              Trusted by
            </div>
            <div className="grid grid-cols-4 gap-x-4 gap-y-3">
              {partners.map((partner) => (
                <div
                  key={partner}
                  className="flex items-center gap-1.5 text-xs text-[#111111]/70 transition-all duration-300 hover:text-[#111111] hover:-translate-y-0.5 cursor-default"
                >
                  <CircleDot className="w-3.5 h-3.5 text-[#111111]/40 shrink-0" />
                  <span className="font-medium truncate">{partner}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* E) Bottom status bar */}
      <div
        className={`border-t border-[#111111]/10 py-5 px-5 sm:px-8 transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: ready ? "900ms" : "0ms" }}
      >
        <div className="shell flex items-center justify-between gap-3 text-xs font-medium uppercase tracking-wider text-[#111111]/60">
          <div>Based in Kathmandu, Nepal</div>
          <div className="hidden sm:block">Remote-first, worldwide</div>
          <div className="inline-flex items-center gap-1.5">
            <span>Scroll to explore</span>
            <span>↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}

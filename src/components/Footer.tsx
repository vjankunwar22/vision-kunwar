"use client";

import React, { useEffect, useRef, useState } from "react";
import { PillButton } from "./ui/PillButton";
import { LogoMark } from "./Icons";
import { scrollToId } from "@/lib/lenis";

interface FooterProps {
  onOpenContact: () => void;
}

export function Footer({ onOpenContact }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden rounded-t-[2rem] bg-[#0a0a0a] text-white"
    >
      <div className="shell relative z-10 pt-20 sm:pt-24 lg:pt-28 pb-10 px-5 sm:px-8">
        {/* CTA Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/10 pb-16">
          <h2 className="max-w-[16ch] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.02em] leading-[1.05] text-white">
            <span className="reveal-line-clip">
              <span
                className={`reveal-line-inner ${inView ? "active" : ""}`}
                style={{ transitionDelay: inView ? "0ms" : "0ms" }}
              >
                Have a project in mind?
              </span>
            </span>
            <span className="reveal-line-clip">
              <span
                className={`reveal-line-inner ${inView ? "active" : ""}`}
                style={{ transitionDelay: inView ? "100ms" : "0ms" }}
              >
                Let&apos;s get to work.
              </span>
            </span>
          </h2>

          <div className="shrink-0">
            <PillButton
              variant="light"
              arrow="up-right"
              onClick={onOpenContact}
            >
              Start a project
            </PillButton>
          </div>
        </div>

        {/* 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center text-lg font-semibold tracking-tight text-white">
              <span>Vision Kunwar</span>
            </div>
            <p className="max-w-[20rem] text-sm text-white/55 leading-relaxed font-normal">
              Full Stack Software Engineer crafting resilient web applications, modular APIs, and scalable architectures.
            </p>
          </div>

          {/* Column 1: Navigation */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-wider text-white/40 font-medium">
              Navigation
            </span>
            <ul className="flex flex-col gap-2.5 text-sm text-white/70">
              <li>
                <button
                  onClick={() => scrollToId("home")}
                  className="animated-link text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("about")}
                  className="animated-link text-left"
                >
                  About Vision
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("works")}
                  className="animated-link text-left"
                >
                  Featured Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("experience")}
                  className="animated-link text-left"
                >
                  Experience &amp; Education
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenContact}
                  className="animated-link text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Core Stack */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-wider text-white/40 font-medium">
              Core Stack
            </span>
            <ul className="flex flex-col gap-2.5 text-sm text-white/70">
              <li>
                <button
                  onClick={() => scrollToId("services")}
                  className="animated-link text-left"
                >
                  Next.js & React
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("services")}
                  className="animated-link text-left"
                >
                  TypeScript & Node.js
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("services")}
                  className="animated-link text-left"
                >
                  PostgreSQL & Prisma
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("services")}
                  className="animated-link text-left"
                >
                  tRPC & REST APIs
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-wider text-white/40 font-medium">
              Connect
            </span>
            <ul className="flex flex-col gap-2.5 text-sm text-white/70">
              <li>
                <a
                  href="https://github.com/vjankunwar22"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animated-link"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/vision-kunwar-94b498232"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animated-link"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="mailto:vjankunwar22@gmail.com"
                  className="animated-link"
                >
                  vjankunwar22@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+9779818473719"
                  className="animated-link"
                >
                  +977-9818473719
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45">
          <div>© 2026 Vision Kunwar. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#about" className="animated-link-legal">
              Kathmandu, Nepal
            </a>
            <button
              onClick={() => scrollToId("home")}
              className="animated-link-legal ml-4"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>

      {/* Watermark */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-6 z-0 text-center select-none text-watermark text-white/[0.05]">
        VISION
      </div>
    </footer>
  );
}

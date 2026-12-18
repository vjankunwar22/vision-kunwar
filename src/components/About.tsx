"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eyebrow } from "./ui/Eyebrow";
import { PillButton } from "./ui/PillButton";
import { Globe, CircleDot, CloseIcon } from "./Icons";
import { scrollToId } from "@/lib/lenis";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const statementPart1 = [
    "Full",
    "Stack",
    "Software",
    "Engineer",
    "with",
    "4+",
    "years",
    "owning",
    "enterprise",
    "web",
    "applications",
    "and",
    "SaaS",
    "platforms",
  ];
  const statementPart2 = [
    "end-to-end",
    "—",
    "from",
    "PostgreSQL",
    "schema",
    "design,",
    "authentication,",
    "and",
    "RBAC",
    "through",
    "modular",
    "backend",
    "architecture",
    "and",
    "production",
    "deployment.",
  ];

  return (
    <section id="about" ref={sectionRef} className="bg-white">
      <div className="shell grid grid-cols-1 lg:grid-cols-2 items-center gap-12 py-24 px-5 sm:px-8 lg:py-32">
        {/* Left: Globe block */}
        <div className="relative min-h-[14rem] lg:min-h-[20rem] flex flex-col justify-between overflow-hidden">
          {/* Big background globe */}
          <div className="absolute -left-4 sm:-left-6 top-1/2 -translate-y-1/2 text-[12rem] sm:text-[16rem] lg:text-[20rem] text-[#111111]/[0.08] select-none pointer-events-none">
            <Globe className="w-full h-full stroke-[1.2]" />
          </div>

          <div className="relative z-10">
            <Eyebrow tone="dark">Full Stack Profile</Eyebrow>
          </div>

          <div
            className={`relative z-10 flex items-center gap-3 text-sm text-[#111111]/70 mt-8 transition-all duration-700 ease-out ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            <Globe className="w-6 h-6 text-[#111111] shrink-0" />
            <span className="max-w-[18rem] leading-relaxed">
              Based in Kathmandu, Nepal — building across education, recruitment, CRM, booking, and e-learning platforms.
            </span>
          </div>
        </div>

        {/* Right: Statement */}
        <div className="flex flex-col gap-10">
          {/* H2 Word Reveal */}
          <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-medium leading-[1.35] tracking-[-0.01em]">
            <span className="text-[#111111]">
              {statementPart1.map((word, i) => (
                <span
                  key={`w1-${i}`}
                  className={`reveal-word inline-block mr-[0.28em] ${inView ? "active" : ""}`}
                  style={{
                    transitionDelay: inView ? `${i * 35}ms` : "0ms",
                  }}
                >
                  {word}
                </span>
              ))}
            </span>
            <span className="text-[#8d8d8d]">
              {statementPart2.map((word, i) => (
                <span
                  key={`w2-${i}`}
                  className={`reveal-word inline-block mr-[0.28em] ${inView ? "active" : ""}`}
                  style={{
                    transitionDelay: inView
                      ? `${(statementPart1.length + i) * 35}ms`
                      : "0ms",
                  }}
                >
                  {word}
                </span>
              ))}
            </span>
          </h2>

          {/* Footer row */}
          <div
            className={`flex flex-wrap items-end justify-between gap-6 border-t border-[#e6e5e2] pt-6 transition-all duration-700 ease-out ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
            style={{ transitionDelay: inView ? "200ms" : "0ms" }}
          >
            <div>
              <span className="block text-sm text-[#111111]/45 mb-2.5">
                Connect with Vision
              </span>
              <div className="flex gap-2">
                {/* GitHub */}
                <a
                  href="https://github.com/vjankunwar22"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 h-9 rounded-full bg-[#0a0a0a] text-white flex items-center justify-center text-xs font-medium transition-transform duration-300 hover:scale-105"
                  title="GitHub"
                >
                  GitHub
                </a>
                {/* LinkedIn */}
                <a
                  href="https://linkedin.com/in/vision-kunwar-94b498232"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 h-9 rounded-full bg-[#0a66c2] text-white flex items-center justify-center text-xs font-medium transition-transform duration-300 hover:scale-105"
                  title="LinkedIn"
                >
                  LinkedIn
                </a>
                {/* Email */}
                <a
                  href="mailto:vjankunwar22@gmail.com"
                  className="px-3.5 h-9 rounded-full bg-[#f1f0ee] text-[#111111]/80 hover:text-[#111111] flex items-center justify-center text-xs font-medium transition-transform duration-300 hover:scale-105"
                  title="Email"
                >
                  Email
                </a>
              </div>
            </div>

            <PillButton
              variant="outline"
              arrow="right"
              onClick={() => scrollToId("works")}
            >
              Explore Projects
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}

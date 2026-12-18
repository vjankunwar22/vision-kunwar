"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eyebrow } from "./ui/Eyebrow";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
}

const statsData: StatItem[] = [
  { target: 4, suffix: "+", label: "Years of continuous production experience" },
  { target: 7, suffix: "+", label: "Production platforms shipped" },
  { target: 3, suffix: "", label: "Engineering teams & companies" },
  { target: 20, suffix: "+", label: "Core technologies in production" },
];

export function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let animated = false;

    function handleScroll() {
      if (animated || !el) return;
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top <= windowHeight * 0.85) {
        animated = true;
        setInView(true);

        const duration = 1200;
        const startTime = performance.now();

        function easeOutCubic(t: number) {
          return 1 - Math.pow(1 - t, 3);
        }

        function updateStep(now: number) {
          const progress = Math.min(1, (now - startTime) / duration);
          const eased = easeOutCubic(progress);

          setCounts(
            statsData.map((stat) => Math.round(eased * stat.target))
          );

          if (progress < 1) {
            requestAnimationFrame(updateStep);
          }
        }

        requestAnimationFrame(updateStep);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="stats" className="bg-white">
      <div className="shell py-16 pb-28 sm:py-20 sm:pb-32 lg:py-24 lg:pb-36 px-5 sm:px-8">
        <div
          ref={containerRef}
          className={`rounded-[2rem] bg-[#0a0a0a] p-8 sm:p-12 md:p-16 text-white shadow-2xl transition-all duration-800 ease-[cubic-bezier(0.18,1,0.26,1)] ${
            inView
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-10 scale-[0.99]"
          }`}
        >
          {/* Eyebrow */}
          <Eyebrow tone="light">By the numbers</Eyebrow>

          {/* Heading */}
          <h2 className="mt-4 max-w-[20ch] text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white">
            <span className="reveal-line-clip">
              <span
                className={`reveal-line-inner ${inView ? "active" : ""}`}
                style={{ transitionDelay: inView ? "120ms" : "0ms" }}
              >
                Proof in the code, not the words.
              </span>
            </span>
          </h2>

          {/* Stats Grid */}
          <ul className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
            {statsData.map((stat, i) => (
              <li
                key={stat.label}
                className={`flex flex-col transition-all duration-700 ease-out ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                }`}
                style={{
                  transitionDelay: inView ? `${i * 90 + 200}ms` : "0ms",
                }}
              >
                <div className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white flex items-baseline">
                  <span>{counts[i]}</span>
                  {stat.suffix && (
                    <span className="text-3xl sm:text-4xl text-[#cf8047] ml-0.5">
                      {stat.suffix}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm text-white/55 font-normal leading-snug">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

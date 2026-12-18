"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eyebrow } from "./ui/Eyebrow";
import { LogoMark, ArrowUpRight } from "./Icons";

interface Project {
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
}

const projects: Project[] = [
  {
    title: "British College SIS",
    category: "Enterprise Monorepo",
    year: "2025",
    description:
      "Enterprise Student Information System monorepo handling enrollment, grading, and admissions with type-safe tRPC APIs.",
    tags: ["React", "TypeScript", "tRPC", "PostgreSQL", "Prisma"],
  },
  {
    title: "Enterprise CRM Platform",
    category: "SaaS & Workflows",
    year: "2025",
    description:
      "Standalone CRM covering customer pipelines, RBAC, automated notifications, payment gateways, and dynamic page builders.",
    tags: ["Node.js", "React", "RBAC", "PostgreSQL", "Tailwind"],
  },
  {
    title: "e-booking.com",
    category: "Travel & Booking",
    year: "2024",
    description:
      "Full-stack hotel and travel booking platform featuring real-time room search, reservation pipelines, and management dashboards.",
    tags: ["Next.js", "Node.js", "REST APIs", "Tailwind CSS"],
  },
  {
    title: "JobAxle Platform",
    category: "Recruitment Engine",
    year: "2024",
    description:
      "Platform connecting employers with talent, featuring automated job postings, candidate management, and hiring workflows.",
    tags: ["TypeScript", "React", "PostgreSQL", "Prisma ORM"],
  },
];

export function Portfolio() {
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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="works" ref={sectionRef} className="bg-white">
      <div className="shell py-16 pb-24 px-5 sm:px-8 lg:py-24 lg:pb-32">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div
            className={`transition-all duration-700 ease-out ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            <Eyebrow tone="dark" pill>
              Portfolio
            </Eyebrow>
          </div>

          <h2 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#111111]">
            <span className="reveal-line-clip">
              <span
                className={`reveal-line-inner ${inView ? "active" : ""}`}
                style={{ transitionDelay: inView ? "120ms" : "0ms" }}
              >
                Selected Work
              </span>
            </span>
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <li
              key={project.title}
              className={`transition-all duration-800 ease-[cubic-bezier(0.18,1,0.26,1)] ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: inView ? `${i * 90}ms` : "0ms",
              }}
            >
              <article className="group relative min-h-[22rem] sm:min-h-[26rem] overflow-hidden rounded-[2rem] bg-[#0a0a0a] p-6 sm:p-8 text-white ring-1 ring-white/5 shadow-2xl transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:scale-[1.012] cursor-pointer">
                {/* Top meta row */}
                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-white/45">
                  <span>
                    {project.category} — {project.year}
                  </span>
                  <div className="w-11 h-11 rounded-full bg-white/10 ring-1 ring-white/15 flex items-center justify-center text-white transition-transform duration-300 group-hover:rotate-45 group-hover:scale-108">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Centered watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                  <div className="flex items-start text-white/90">
                    <LogoMark className="w-18 h-18 fill-current" />
                    <span className="text-[0.75rem] text-white/60 -ml-1">®</span>
                  </div>
                </div>

                {/* Bottom block */}
                <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-[28rem] text-sm text-white/55 leading-relaxed font-normal">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex border border-white/25 rounded-full py-1.5 px-3.5 text-sm text-white bg-transparent font-normal"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

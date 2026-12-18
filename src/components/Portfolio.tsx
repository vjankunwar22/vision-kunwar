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
    title: "The British College SIS",
    category: "Enterprise Monorepo • E-works",
    year: "2025–2026",
    description:
      "Enterprise Student Information System cutting manual academic-admin workload across enrollment, grading, and admissions with type-safe tRPC APIs.",
    tags: ["TypeScript", "React", "Node.js", "tRPC", "PostgreSQL", "Prisma"],
  },
  {
    title: "Standalone CRM Platform",
    category: "SaaS & Operations • E-works",
    year: "2025–2026",
    description:
      "Organization-wide CRM covering customer workflows, RBAC, automated notifications, payment gateways, dynamic page builders, and admin management.",
    tags: ["Node.js", "React", "RBAC", "PostgreSQL", "Prisma ORM"],
  },
  {
    title: "HIDCL Official Website",
    category: "Full Stack • Independent Project",
    year: "Production",
    description:
      "Delivered the official website for Hydroelectricity Investment and Development Company Limited as an independent side project covering frontend and backend.",
    tags: ["Full Stack", "React", "Next.js", "Node.js", "Responsive UI"],
  },
  {
    title: "e-booking.com",
    category: "Travel & Booking • TechAxis",
    year: "2024–2025",
    description:
      "Full-stack hotel and travel booking platform with real-time search, reservation workflows, and management dashboards.",
    tags: ["TypeScript", "React", "Node.js", "REST APIs", "PostgreSQL"],
  },
  {
    title: "JobAxle Platform",
    category: "Recruitment Engine • TechAxis",
    year: "2024–2025",
    description:
      "Recruitment platform connecting employers with job seekers, featuring job posting, candidate management, and end-to-end hiring workflows.",
    tags: ["TypeScript", "React", "tRPC", "PostgreSQL", "JWT & RBAC"],
  },
  {
    title: "RemotelyLearn & Everest Edu",
    category: "E-Learning • TechAxis",
    year: "2024–2025",
    description:
      "Digital learning platforms powering course enrollment and structured content-delivery systems for students and educators.",
    tags: ["React", "Node.js", "Prisma ORM", "PostgreSQL", "REST APIs"],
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
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="works" ref={sectionRef} className="bg-white">
      <div className="shell py-16 pb-20 px-5 sm:px-8 lg:py-24 lg:pb-28">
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

        {/* 6 Cards Grid */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <li
              key={project.title}
              className={`transition-all duration-800 ease-[cubic-bezier(0.18,1,0.26,1)] ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: inView ? `${i * 80}ms` : "0ms",
              }}
            >
              <article className="group relative flex flex-col justify-between min-h-[22rem] sm:min-h-[25rem] overflow-hidden rounded-[2rem] bg-[#0a0a0a] p-6 sm:p-8 text-white ring-1 ring-white/5 shadow-2xl transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:scale-[1.012]">
                {/* Top meta row */}
                <div className="relative z-10 flex items-center justify-between gap-3 text-xs uppercase tracking-wider text-white/50">
                  <span>
                    {project.category} — {project.year}
                  </span>
                  <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full bg-white/10 ring-1 ring-white/15 flex items-center justify-center text-white transition-transform duration-300 group-hover:rotate-45 group-hover:scale-108">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Centered watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-15">
                  <div className="flex items-start text-white">
                    <LogoMark className="w-20 h-20 fill-current" />
                  </div>
                </div>

                {/* Bottom block */}
                <div className="relative z-10 mt-12 sm:mt-16">
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 max-w-[30rem] text-sm text-white/65 leading-relaxed font-normal">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex border border-white/20 rounded-full py-1 px-3 text-xs sm:text-sm text-white/90 bg-white/[0.04] font-normal"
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

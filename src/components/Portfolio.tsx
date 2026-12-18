"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Eyebrow } from "./ui/Eyebrow";
import { PillButton } from "./ui/PillButton";
import {
  RotundaCarousel,
  type RotundaCarouselItem,
} from "./ui/RotundaCarousel";

interface Project {
  title: string;
  shortLabel: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  href?: string;
  domainLabel?: string;
}

const projects: Project[] = [
  {
    title: "The British College SIS",
    shortLabel: "British College SIS",
    category: "E-works • Enterprise Monorepo",
    description:
      "Enterprise Student Information System cutting manual academic-admin workload across enrollment, grading, and admissions with type-safe tRPC APIs.",
    tags: ["TypeScript", "React", "Node.js", "tRPC", "PostgreSQL", "Prisma"],
    image: "/images/projects/british-college-sis.png",
  },
  {
    title: "Standalone CRM Platform",
    shortLabel: "Enterprise CRM",
    category: "E-works • Multi-Tenant SaaS",
    description:
      "Organization-wide CRM covering customer workflows, RBAC, automated notifications, payment gateways, dynamic page builders, and admin management.",
    tags: ["Node.js", "React", "RBAC", "PostgreSQL", "Prisma ORM"],
    image: "/images/projects/enterprise-crm.png",
  },
  {
    title: "HIDCL Official Website",
    shortLabel: "HIDCL",
    category: "Independent • Full Stack",
    description:
      "Official web portal for Hydroelectricity Investment and Development Company Limited delivered end-to-end across frontend and backend.",
    tags: ["Full Stack", "React", "Next.js", "Node.js", "Responsive UI"],
    image: "/images/projects/hidcl-live.png",
    href: "https://hidcl.org.np",
    domainLabel: "hidcl.org.np",
  },
  {
    title: "eBooking Nepal",
    shortLabel: "eBooking Nepal",
    category: "TechAxis • Travel & Booking",
    description:
      "Full-stack hotel and travel booking platform with real-time search, reservation workflows, and property management dashboards.",
    tags: ["TypeScript", "React", "Node.js", "REST APIs", "PostgreSQL"],
    image: "/images/projects/ebooking-live.png",
    href: "https://ebookingnepal.com",
    domainLabel: "ebookingnepal.com",
  },
  {
    title: "JobAxle Platform",
    shortLabel: "JobAxle",
    category: "TechAxis • Recruitment",
    description:
      "Recruitment platform connecting employers with job seekers through job postings, candidate tracking, and end-to-end hiring workflows.",
    tags: ["TypeScript", "React", "tRPC", "PostgreSQL", "JWT & RBAC"],
    image: "/images/projects/jobaxle-live.png",
    href: "https://jobaxle.com",
    domainLabel: "jobaxle.com",
  },
  {
    title: "Everest Edu Academy",
    shortLabel: "Everest Edu",
    category: "TechAxis • E-Learning",
    description:
      "Digital learning platform powering course enrollment, tutoring bookings, and structured content delivery for students and educators.",
    tags: ["React", "Node.js", "Prisma ORM", "PostgreSQL", "REST APIs"],
    image: "/images/projects/everestedu-live.png",
    href: "https://everesteduacademy.ca",
    domainLabel: "everesteduacademy.ca",
  },
];

export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [seekRequest, setSeekRequest] = useState<{
    index: number;
    seq: number;
  } | null>(null);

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

  const rotundaItems: RotundaCarouselItem[] = useMemo(
    () =>
      projects.map((p) => ({
        src: p.image,
        alt: p.title,
        label: p.shortLabel,
        href: p.href,
        target: p.href ? "_blank" : undefined,
      })),
    []
  );

  const handleActiveChange = useCallback((idx: number) => {
    setActiveIndex(idx);
  }, []);

  const handleSelectProject = (idx: number) => {
    setActiveIndex(idx);
    setSeekRequest((prev) => ({ index: idx, seq: (prev?.seq ?? 0) + 1 }));
  };

  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <section id="works" ref={sectionRef} className="bg-white">
      <div className="shell py-16 pb-20 px-5 sm:px-8 lg:py-24 lg:pb-28">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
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

          <p className="mt-3 text-sm text-[#111111]/55 max-w-[34rem]">
            Drag the ring to explore projects, hover any tile to inspect, or click a live site to open it.
          </p>
        </div>

        {/* Rotunda Carousel + Active Project Spotlight (exact equal width & locked height) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left: Spinning Rotunda Carousel */}
          <div className="relative flex flex-col rounded-[2rem] border border-[#e6e5e2] bg-[#f7f6f4] overflow-hidden h-[24rem] sm:h-[30rem] lg:h-[38rem]">
            <RotundaCarousel
              items={rotundaItems}
              onActiveChange={handleActiveChange}
              seekRequest={seekRequest}
              radius={205}
              maxSize={186}
              minSize={80}
              taper={1.35}
              focusAngle={180}
              minOpacity={0.62}
              cornerRadius={18}
              objectFit="cover"
              orientation="upright"
              shadow
              minItems={6}
              autoSpin
              speed={8}
              direction="clockwise"
              pauseOnHover
              hoverScale={1.16}
              glide={0.94}
              smoothing={0.25}
              draggable
              dragSensitivity={1}
              wheel={false}
              grabCursor
              aria-label="Selected Work projects carousel"
              className="h-full w-full"
            />

            {/* Subtle interaction hint inside top-left */}
            <div className="pointer-events-none absolute left-5 top-5 hidden sm:inline-flex items-center gap-2 rounded-full border border-[#e6e5e2] bg-white/80 backdrop-blur-md px-3 py-1 text-[0.7rem] font-medium text-[#111111]/65">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b15f2c]" />
              <span>Drag to spin</span>
            </div>
          </div>

          {/* Right: Active Project Spotlight Card (locked to exact same height as carousel) */}
          <article className="flex flex-col justify-between rounded-[2rem] bg-[#0a0a0a] p-5 sm:p-6 text-white shadow-2xl ring-1 ring-white/10 lg:h-[38rem]">
            <div>
              {/* Crisp 16:9 Live Previews (pre-mounted crossfade — zero flash when switching) */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.15rem] bg-[#161616] ring-1 ring-white/10">
                {projects.map((p, idx) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={p.title}
                    src={p.image}
                    alt={`${p.title} website preview`}
                    aria-hidden={idx !== activeIndex}
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
                      idx === activeIndex
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                    }`}
                  />
                ))}
              </div>

              {/* Project Info */}
              <div className="mt-5">
                <div className="flex items-center justify-between gap-3 text-[0.7rem] font-medium uppercase tracking-wider text-[#cf8047]">
                  <span>{activeProject.category}</span>
                  <span className="font-mono text-white/40 shrink-0">
                    0{activeIndex + 1} / 0{projects.length}
                  </span>
                </div>

                <h3 className="mt-1.5 text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-white">
                  {activeProject.title}
                </h3>

                <p className="mt-2 text-sm text-white/65 leading-relaxed line-clamp-3 min-h-[3.9rem]">
                  {activeProject.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex border border-white/15 rounded-full py-0.5 px-2.5 text-xs text-white/85 bg-white/[0.05]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Link CTA or Internal Badge (locked h-12 so switching projects never shifts layout) */}
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
              <div className="h-12 flex items-center">
                {activeProject.href ? (
                  <PillButton
                    variant="light"
                    arrow="up-right"
                    href={activeProject.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit {activeProject.domainLabel}
                  </PillButton>
                ) : (
                  <span className="inline-flex h-12 items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-5 text-sm font-medium text-white/75">
                    <span className="w-2 h-2 rounded-full bg-[#cf8047]" />
                    Internal Enterprise Platform
                  </span>
                )}
              </div>
            </div>
          </article>
        </div>

        {/* Centered Quick Project Selector Pills */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {projects.map((p, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={p.title}
                type="button"
                onClick={() => handleSelectProject(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "border-[#0a0a0a] bg-[#0a0a0a] text-white"
                    : "border-[#e6e5e2] bg-[#f1f0ee]/70 text-[#111111]/75 hover:border-[#111111]/30 hover:text-[#111111]"
                }`}
              >
                <span
                  className={
                    isActive ? "text-[#cf8047]" : "text-[#111111]/40"
                  }
                >
                  0{idx + 1}
                </span>
                <span>{p.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

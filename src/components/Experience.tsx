"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Eyebrow } from "./ui/Eyebrow";
import { scrollToId } from "@/lib/lenis";

interface ExpItem {
  id: string;
  step: string;
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
}

interface EduItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  focus?: string;
}

const experiences: ExpItem[] = [
  {
    id: "exp-eworks",
    step: "01",
    company: "E-works",
    role: "Software Engineer",
    period: "July 2025 – August 2026",
    location: "Kathmandu District, Nepal",
    points: [
      "Cut manual academic-admin workload by building an enterprise Student Information System for The British College using Node.js, TypeScript, React, tRPC, PostgreSQL, and Prisma ORM in a scalable monorepo.",
      "Enabled organization-wide customer operations by architecting a standalone CRM platform covering customer workflows, notifications, and admin management.",
      "Accelerated feature delivery across products by designing reusable PostgreSQL schemas and backend modules for organizations, departments, authentication, RBAC, notifications, gateways, and dynamic page builders.",
      "Improved reliability of core workflows by implementing type-safe APIs and reusable frontend components for enrollment, grading, admissions, and customer management.",
      "Raised release quality by contributing to peer code reviews, API testing, and CI/CD pipelines across production deployments.",
    ],
  },
  {
    id: "exp-techaxis",
    step: "02",
    company: "TechAxis",
    role: "Software Developer, progressed from Frontend Web Developer",
    period: "Nov 2024 – June 2025",
    location: "Lalitpur District, Nepal",
    points: [
      "Expanded booking capability by developing full-stack search, reservation, and management features for e-booking.com, a hotel and travel booking platform.",
      "Connected employers with job seekers by building core features for JobAxle, including job posting, candidate management, and hiring workflows.",
      "Supported digital learning delivery by contributing to RemotelyLearn and Everest Edu Academy course enrollment and content-delivery systems.",
      "Shipped production features using Node.js, TypeScript, React, PostgreSQL, Prisma ORM, REST APIs, tRPC, JWT authentication, and RBAC.",
      "Earned promotion from Frontend Web Developer to Full Stack Software Developer by taking ownership of frontend interfaces, backend services, code reviews, and production deployments.",
    ],
  },
  {
    id: "exp-himalayan-it",
    step: "03",
    company: "Himalayan IT",
    role: "Junior Software Developer",
    period: "Nov 2022 – Oct 2024",
    location: "New Baneshwor, Kathmandu, Nepal",
    points: [
      "Maintained reliable web-based applications over 3 years of continuous service by developing, testing, and debugging production software.",
      "Reduced integration issues by connecting third-party APIs and managing relational databases across client applications.",
      "Ensured on-time, quality releases by actively participating in software testing cycles alongside cross-functional development teams.",
      "Built a strong technical foundation in clean, maintainable coding practices while collaborating on end-to-end feature delivery.",
    ],
  },
];

const education: EduItem[] = [
  {
    institution: "Leeds Beckett University",
    degree: "Bachelor of Science in Computer Science",
    period: "March 2020 – September 2024",
    location: "United Kingdom",
    focus: "Focus: Software Engineering, Algorithms, and Modern Web Development",
  },
  {
    institution: "Little Angels’ College",
    degree: "+2",
    period: "May 2017 – November 2019",
    location: "Lalitpur, Nepal",
  },
];

function TimelineMilestone({
  exp,
  index,
  prefersReducedMotion,
}: {
  exp: ExpItem;
  index: number;
  prefersReducedMotion: boolean | null;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const isRightSide = index % 2 === 1;

  // Scroll-driven reveal for each milestone card + its pointing connector line
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start 88%", "start 50%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const cardOpacity = useTransform(smoothProgress, [0, 0.7], [0.15, 1]);
  const cardY = useTransform(smoothProgress, [0, 1], [44, 0]);
  const cardScale = useTransform(smoothProgress, [0, 1], [0.97, 1]);
  const pointerScaleX = useTransform(smoothProgress, [0.15, 0.85], [0, 1]);
  const nodeScale = useTransform(smoothProgress, [0, 0.6], [0.85, 1]);
  const activeRingOpacity = useTransform(smoothProgress, [0.25, 0.7], [0, 1]);

  return (
    <div
      id={exp.id}
      ref={itemRef}
      className="relative grid grid-cols-1 lg:grid-cols-12 items-start lg:items-center gap-6 lg:gap-0 pl-12 sm:pl-16 lg:pl-0"
    >
      {/* Center / Left Spine Milestone Node */}
      <motion.div
        style={prefersReducedMotion ? undefined : { scale: nodeScale }}
        className="absolute left-4 sm:left-6 lg:left-1/2 top-7 lg:top-1/2 -translate-x-1/2 lg:-translate-y-1/2 z-20 flex items-center justify-center"
      >
        {/* Outer pulse ring illuminated on scroll */}
        <motion.span
          style={prefersReducedMotion ? { opacity: 1 } : { opacity: activeRingOpacity }}
          className="absolute -inset-2 rounded-full bg-[#cf8047]/20 blur-[2px]"
        />
        <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#0a0a0a] text-white border-2 border-[#cf8047] shadow-md flex items-center justify-center text-xs font-semibold tracking-wider">
          {exp.step}
        </div>
      </motion.div>

      {/* Mobile horizontal pointer line (spine -> card on right) */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? { scaleX: 1 }
            : { scaleX: pointerScaleX, originX: 0 }
        }
        className="lg:hidden absolute left-4 sm:left-6 top-[2.875rem] sm:top-[3.125rem] -translate-y-1/2 w-7 sm:w-9 h-[2px] bg-gradient-to-r from-[#cf8047] to-[#b15f2c] z-10 flex items-center justify-end"
      >
        <span className="w-0 h-0 border-y-[4px] border-y-transparent border-l-[6px] border-l-[#b15f2c] translate-x-1" />
      </motion.div>

      {/* Desktop Left Column (either the Card for even index, or the Period Callout for odd index) */}
      <div
        className={`lg:col-span-5 ${
          isRightSide ? "hidden lg:flex lg:flex-col lg:items-end lg:pr-12 lg:text-right" : "lg:pr-12"
        }`}
      >
        {isRightSide ? (
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { opacity: cardOpacity, y: cardY }
            }
            className="flex flex-col items-end gap-1.5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6e5e2] bg-[#f1f0ee] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#b15f2c]">
              <span>Step {exp.step}</span>
              <span className="text-[#111111]/30">•</span>
              <span>{exp.period}</span>
            </span>
            <span className="text-sm font-medium text-[#111111]/55 mt-1">
              {exp.location}
            </span>
          </motion.div>
        ) : (
          <motion.article
            style={
              prefersReducedMotion
                ? undefined
                : { opacity: cardOpacity, y: cardY, scale: cardScale }
            }
            className="relative rounded-[2rem] bg-[#f1f0ee] border border-[#e6e5e2]/80 p-6 sm:p-8 shadow-sm transition-shadow duration-300 hover:shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-[#b15f2c]">
              <span>{exp.period}</span>
              <span className="text-[#111111]/50">{exp.location}</span>
            </div>

            <h3 className="mt-3 text-2xl sm:text-3xl font-semibold text-[#111111] tracking-tight">
              {exp.company}
            </h3>
            <div className="mt-1 text-sm sm:text-base font-medium text-[#111111]/65">
              {exp.role}
            </div>

            <ul className="mt-5 space-y-2.5 text-sm text-[#111111]/75 leading-relaxed">
              {exp.points.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#b15f2c] shrink-0 mt-2" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        )}
      </div>

      {/* Desktop Center Connector Spacer (col-span-2) with animated pointing arrow line */}
      <div className="hidden lg:flex lg:col-span-2 relative items-center justify-center h-full">
        {isRightSide ? (
          /* Line pointing RIGHT from center spine -> TechAxis card */
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? { scaleX: 1 }
                : { scaleX: pointerScaleX, originX: 0 }
            }
            className="absolute left-1/2 -right-10 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#cf8047] to-[#b15f2c] flex items-center justify-end"
          >
            <span className="w-0 h-0 border-y-[5px] border-y-transparent border-l-[7px] border-l-[#b15f2c] translate-x-0.5" />
          </motion.div>
        ) : (
          /* Line pointing LEFT from center spine -> E-works / Himalayan IT card */
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? { scaleX: 1 }
                : { scaleX: pointerScaleX, originX: 1 }
            }
            className="absolute -left-10 right-1/2 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-l from-[#cf8047] to-[#b15f2c] flex items-center justify-start"
          >
            <span className="w-0 h-0 border-y-[5px] border-y-transparent border-r-[7px] border-r-[#b15f2c] -translate-x-0.5" />
          </motion.div>
        )}
      </div>

      {/* Desktop Right Column (either Period Callout for even index, or the Card for odd index — and on mobile always renders odd cards) */}
      <div
        className={`lg:col-span-5 ${
          isRightSide ? "lg:pl-12" : "hidden lg:flex lg:flex-col lg:items-start lg:pl-12 lg:text-left"
        }`}
      >
        {isRightSide ? (
          <motion.article
            style={
              prefersReducedMotion
                ? undefined
                : { opacity: cardOpacity, y: cardY, scale: cardScale }
            }
            className="relative rounded-[2rem] bg-[#f1f0ee] border border-[#e6e5e2]/80 p-6 sm:p-8 shadow-sm transition-shadow duration-300 hover:shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-[#b15f2c]">
              <span>{exp.period}</span>
              <span className="text-[#111111]/50">{exp.location}</span>
            </div>

            <h3 className="mt-3 text-2xl sm:text-3xl font-semibold text-[#111111] tracking-tight">
              {exp.company}
            </h3>
            <div className="mt-1 text-sm sm:text-base font-medium text-[#111111]/65">
              {exp.role}
            </div>

            <ul className="mt-5 space-y-2.5 text-sm text-[#111111]/75 leading-relaxed">
              {exp.points.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#b15f2c] shrink-0 mt-2" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ) : (
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { opacity: cardOpacity, y: cardY }
            }
            className="flex flex-col items-start gap-1.5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6e5e2] bg-[#f1f0ee] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#b15f2c]">
              <span>Step {exp.step}</span>
              <span className="text-[#111111]/30">•</span>
              <span>{exp.period}</span>
            </span>
            <span className="text-sm font-medium text-[#111111]/55 mt-1">
              {exp.location}
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Master vertical scroll path progress from E-works -> TechAxis -> Himalayan IT
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 60%"],
  });

  const smoothLineProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const beaconTop = useTransform(smoothLineProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="bg-white">
      <div className="shell py-16 px-5 sm:px-8 lg:py-28">
        {/* Section Header + Quick Jump Step Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <Eyebrow tone="dark">Professional Experience</Eyebrow>
            <h2 className="mt-4 max-w-[16ch] text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#111111]">
              Career Path &amp; Track Record
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {experiences.map((exp, idx) => (
              <React.Fragment key={exp.id}>
                <button
                  type="button"
                  onClick={() => scrollToId(exp.id, { offset: -110 })}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e6e5e2] bg-[#f1f0ee]/70 hover:bg-[#0a0a0a] hover:text-white hover:border-[#0a0a0a] px-3.5 py-1.5 text-xs font-medium text-[#111111]/80 transition-colors cursor-pointer"
                >
                  <span className="text-[#b15f2c] font-semibold">{exp.step}</span>
                  <span>{exp.company}</span>
                </button>
                {idx < experiences.length - 1 && (
                  <span className="text-xs text-[#111111]/30 select-none">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Scroll-Driven Vertical Timeline Path */}
        <div ref={timelineRef} className="relative py-4">
          {/* Background static guide track */}
          <div
            aria-hidden="true"
            className="absolute left-4 sm:left-6 lg:left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#e6e5e2] rounded-full"
          />

          {/* Foreground animated scroll-progress path */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? { scaleY: 1, originY: 0 }
                : { scaleY: smoothLineProgress, originY: 0 }
            }
            className="absolute left-4 sm:left-6 lg:left-1/2 top-0 bottom-0 -translate-x-1/2 w-[3px] rounded-full bg-gradient-to-b from-[#cf8047] via-[#b15f2c] to-[#0a0a0a] z-10"
          />

          {/* Traveling beacon dot at the leading edge of the scroll line */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ top: beaconTop }}
              className="absolute left-4 sm:left-6 lg:left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
            >
              <span className="block w-3.5 h-3.5 rounded-full bg-[#cf8047] ring-4 ring-[#cf8047]/25 shadow-sm" />
            </motion.div>
          )}

          {/* Milestones: 01 E-works -> 02 TechAxis -> 03 Himalayan IT */}
          <div className="flex flex-col gap-16 sm:gap-24 lg:gap-28">
            {experiences.map((exp, index) => (
              <TimelineMilestone
                key={exp.id}
                exp={exp}
                index={index}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>

        {/* Education Sub-section */}
        <div className="mt-20 sm:mt-24 pt-12 border-t border-[#e6e5e2]">
          <div className="mb-6">
            <Eyebrow tone="dark">Education</Eyebrow>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-[1.75rem] border border-[#e6e5e2] bg-white p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#111111]/20"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-[#b15f2c]">
                    <span>{edu.period}</span>
                    <span className="text-[#111111]/45">{edu.location}</span>
                  </div>
                  <h3 className="mt-3 text-xl sm:text-2xl font-semibold text-[#111111] tracking-tight">
                    {edu.institution}
                  </h3>
                  <div className="mt-1 text-sm font-medium text-[#111111]/70">
                    {edu.degree}
                  </div>
                  {edu.focus && (
                    <p className="mt-3 text-sm text-[#111111]/55 leading-relaxed">
                      {edu.focus}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

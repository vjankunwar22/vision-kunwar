"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eyebrow } from "./ui/Eyebrow";

interface ExpItem {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
}

const experiences: ExpItem[] = [
  {
    company: "E-works",
    role: "Software Engineer",
    period: "July 2025 — Present",
    location: "Kathmandu, Nepal",
    points: [
      "Cut manual academic-admin workload by building an enterprise Student Information System for The British College using Node.js, TypeScript, React, tRPC, PostgreSQL, and Prisma ORM in a scalable monorepo.",
      "Architected a standalone CRM platform covering customer workflows, automated notifications, and multi-tenant admin management.",
      "Designed reusable PostgreSQL schemas and modular backend services for organizations, RBAC authentication, and dynamic page builders.",
      "Improved reliability of core admission and grading workflows by implementing strictly type-safe APIs.",
    ],
  },
  {
    company: "TechAxis",
    role: "Software Developer (Promoted from Frontend)",
    period: "June 2024 — June 2025",
    location: "Lalitpur, Nepal",
    points: [
      "Expanded booking capability by developing full-stack search, reservation, and inventory management for e-booking.com.",
      "Connected employers with top job seekers by building core candidate management workflows for JobAxle.",
      "Supported digital learning delivery by engineering features for RemotelyLearn and Everest Edu Academy.",
      "Earned early promotion from Frontend Developer to Full Stack Engineer through ownership of end-to-end releases.",
    ],
  },
];

export function Experience() {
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
    <section id="experience" ref={sectionRef} className="bg-white">
      <div className="shell py-16 px-5 sm:px-8 lg:py-24">
        <div
          className={`transition-all duration-700 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <Eyebrow tone="dark">Experience</Eyebrow>
        </div>

        <h2 className="mt-4 mb-12 max-w-[18ch] text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#111111]">
          <span className="reveal-line-clip">
            <span
              className={`reveal-line-inner ${inView ? "active" : ""}`}
              style={{ transitionDelay: inView ? "120ms" : "0ms" }}
            >
              Proven Track Record
            </span>
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              className={`rounded-[2rem] bg-[#f1f0ee] p-7 sm:p-9 flex flex-col justify-between transition-all duration-700 ease-out ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: inView ? `${i * 120 + 200}ms` : "0ms",
              }}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#b15f2c]">
                  <span>{exp.period}</span>
                  <span className="text-[#111111]/45">{exp.location}</span>
                </div>

                <h3 className="mt-3 text-2xl sm:text-3xl font-semibold text-[#111111] tracking-tight">
                  {exp.company}
                </h3>
                <div className="text-sm font-medium text-[#111111]/60 mt-0.5">
                  {exp.role}
                </div>

                <ul className="mt-6 space-y-3 text-sm text-[#111111]/70 leading-relaxed">
                  {exp.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#b15f2c] shrink-0 mt-2" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

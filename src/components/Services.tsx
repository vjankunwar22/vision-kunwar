"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eyebrow } from "./ui/Eyebrow";
import { ArrowUpRight } from "./Icons";

interface SkillGroup {
  id: string;
  title: string;
  desc: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    id: "01",
    title: "Languages & Frontend",
    desc: "Responsive, component-driven interfaces built for speed and maintainability.",
    skills: [
      "TypeScript",
      "JavaScript",
      "SQL",
      "HTML5",
      "CSS3",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Responsive UI",
      "Component-Based Architecture",
    ],
  },
  {
    id: "02",
    title: "Backend & APIs",
    desc: "End-to-end type-safe APIs and modular backend services built to scale across teams.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "tRPC",
      "API Design",
      "Modular Services",
    ],
  },
  {
    id: "03",
    title: "Database & Schema Modeling",
    desc: "Reusable relational schemas and high-integrity data layers powering enterprise platforms.",
    skills: [
      "PostgreSQL",
      "Prisma ORM",
      "Relational Database Design",
      "Schema Modeling",
    ],
  },
  {
    id: "04",
    title: "Auth, Security & DevOps",
    desc: "Production-grade access control, automated pipelines, and disciplined release workflows.",
    skills: [
      "JWT Authentication",
      "RBAC",
      "Permission-Based Access",
      "API Security",
      "Git",
      "Docker",
      "GitHub Actions",
      "CI/CD",
      "Postman",
      "Agile/Scrum",
    ],
  },
];

export function Services() {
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
    <section id="services" ref={sectionRef} className="bg-white">
      <div className="shell py-20 px-5 sm:px-8 lg:py-28">
        <div
          className={`transition-all duration-700 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <Eyebrow tone="dark">Technical Skills &amp; Capabilities</Eyebrow>
        </div>

        <h2 className="mt-5 mb-12 sm:mb-14 max-w-[18ch] text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#111111]">
          <span className="reveal-line-clip">
            <span
              className={`reveal-line-inner ${inView ? "active" : ""}`}
              style={{ transitionDelay: inView ? "120ms" : "0ms" }}
            >
              What I build best
            </span>
          </span>
        </h2>

        {/* Rows */}
        <ul className="flex flex-col">
          {skillGroups.map((group, i) => (
            <li
              key={group.id}
              className={`transition-all duration-700 ease-out ${
                i !== 0 ? "border-t border-[#e6e5e2]" : ""
              } ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{
                transitionDelay: inView ? `${i * 80}ms` : "0ms",
              }}
            >
              <div className="group flex flex-col lg:flex-row lg:items-center gap-4 sm:gap-6 py-6 sm:py-8 px-4 sm:px-6 lg:hover:px-8 rounded-[1.25rem] transition-all duration-300 ease-[cubic-bezier(0.24,1,0.26,1)] hover:bg-[#f1f0ee]">
                <div className="flex items-center gap-4 sm:gap-6 lg:w-[24rem] shrink-0">
                  {/* Index */}
                  <span className="w-7 sm:w-10 text-sm sm:text-base font-medium text-[#111111]/40 shrink-0">
                    {group.id}
                  </span>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#111111]">
                    {group.title}
                  </h3>
                </div>

                {/* Description + Skills */}
                <div className="flex-1 pl-11 sm:pl-16 lg:pl-0 flex flex-col gap-3">
                  <p className="max-w-[34rem] text-sm text-[#111111]/60 leading-relaxed font-normal">
                    {group.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex rounded-full border border-[#e6e5e2] bg-white px-3 py-1 text-xs font-medium text-[#111111]/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Trailing badge */}
                <div className="hidden lg:flex w-12 h-12 rounded-full bg-[#0a0a0a] text-white items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-1.5">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eyebrow } from "./ui/Eyebrow";
import { ArrowUpRight } from "./Icons";

interface ServiceItem {
  id: string;
  title: string;
  desc: string;
}

const services: ServiceItem[] = [
  {
    id: "01",
    title: "Full Stack Engineering",
    desc: "Production web applications & SaaS built with Next.js, React, Node.js, and TypeScript.",
  },
  {
    id: "02",
    title: "Type-Safe APIs & Backends",
    desc: "End-to-end type safety using tRPC, REST APIs, Express.js, and modular microservices.",
  },
  {
    id: "03",
    title: "Database & Schema Modeling",
    desc: "Relational database design, PostgreSQL schemas, Prisma ORM, and query optimization.",
  },
  {
    id: "04",
    title: "Auth, RBAC & Cloud CI/CD",
    desc: "JWT authentication, granular RBAC permissions, Docker containers, and GitHub Actions CI/CD.",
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
          <Eyebrow tone="dark">Services</Eyebrow>
        </div>

        <h2 className="mt-5 mb-12 sm:mb-14 max-w-[16ch] text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#111111]">
          <span className="reveal-line-clip">
            <span
              className={`reveal-line-inner ${inView ? "active" : ""}`}
              style={{ transitionDelay: inView ? "120ms" : "0ms" }}
            >
              What we do best
            </span>
          </span>
        </h2>

        {/* Rows */}
        <ul className="flex flex-col">
          {services.map((service, i) => (
            <li
              key={service.id}
              className={`transition-all duration-700 ease-out ${
                i !== 0 ? "border-t border-[#e6e5e2]" : ""
              } ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{
                transitionDelay: inView ? `${i * 80}ms` : "0ms",
              }}
            >
              <div className="group flex items-center gap-4 sm:gap-6 py-6 sm:py-8 px-6 hover:px-8 rounded-[1.25rem] transition-all duration-300 ease-[cubic-bezier(0.24,1,0.26,1)] hover:bg-[#f1f0ee] cursor-pointer">
                {/* Index */}
                <span className="w-7 sm:w-10 text-sm sm:text-base font-medium text-[#111111]/40 shrink-0">
                  {service.id}
                </span>

                {/* Title */}
                <h3 className="flex-1 text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-[#111111]">
                  {service.title}
                </h3>

                {/* Description (desktop) */}
                <p className="hidden lg:block max-w-[20rem] text-sm text-[#111111]/55 leading-relaxed font-normal">
                  {service.desc}
                </p>

                {/* Trailing badge */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0a0a0a] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-1.5">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

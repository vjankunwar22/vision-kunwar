"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "./Icons";

export function CreateBand() {
  const bandRef = useRef<HTMLUListElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = bandRef.current;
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

  const items = [
    {
      type: "text",
      content: "Design",
      style: "bg-[#f1f0ee] text-[#111111]",
    },
    {
      type: "text",
      content: "Build",
      style: "bg-gradient-to-br from-[#cf8047] to-[#97501f] text-white shadow-sm",
    },
    {
      type: "icon",
      content: <ArrowRight className="w-9 h-9 sm:w-12 sm:h-12 text-white" />,
      style: "bg-[#0a0a0a] text-white",
    },
    {
      type: "text",
      content: "Scale",
      style: "bg-[#f1f0ee]/60 text-[#111111]/45",
    },
  ];

  return (
    <section className="bg-white">
      <ul
        ref={bandRef}
        className="shell flex flex-col sm:flex-row gap-3 sm:gap-4 py-10 px-5 sm:px-8"
      >
        {items.map((item, i) => (
          <li
            key={i}
            className={`flex-1 transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
            }`}
            style={{
              transitionDelay: inView ? `${i * 120}ms` : "0ms",
            }}
          >
            <div
              className={`grid place-items-center h-24 sm:h-40 rounded-full text-3xl sm:text-4xl font-medium tracking-tight select-none transition-transform duration-300 hover:scale-103 cursor-default ${item.style}`}
            >
              {item.content}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

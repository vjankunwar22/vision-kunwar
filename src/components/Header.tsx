"use client";

import React, { useEffect, useState } from "react";
import { LogoMark, GridIcon } from "./Icons";
import { scrollToId } from "@/lib/lenis";

interface HeaderProps {
  ready: boolean;
  onOpenMenu: () => void;
  onOpenContact: () => void;
}

export function Header({ ready, onOpenMenu, onOpenContact }: HeaderProps) {
  const [timeStr, setTimeStr] = useState("9:41am");
  const [dateStr, setDateStr] = useState("12 March, 2025");

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      const hours = now.getHours();
      const mins = now.getMinutes().toString().padStart(2, "0");
      const meridiem = hours >= 12 ? "pm" : "am";
      const displayHours = hours % 12 || 12;
      setTimeStr(`${displayHours}:${mins}${meridiem}`);

      const day = now.getDate();
      const month = now.toLocaleString("en-US", { month: "long" });
      const year = now.getFullYear();
      setDateStr(`${day} ${month}, ${year}`);
    }

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className={`absolute inset-x-0 top-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        ready ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3.5"
      }`}
      style={{ transitionDelay: ready ? "150ms" : "0ms" }}
    >
      <div className="shell flex items-center justify-between gap-6 px-5 py-5 sm:px-8 sm:py-6">
        {/* Left: Brand Button */}
        <button
          onClick={() => scrollToId("home")}
          className="flex items-center text-lg font-semibold tracking-tight transition-transform duration-300 hover:scale-104 text-[#111111]"
          aria-label="Vision Kunwar - Home"
        >
          <span>Vision Kunwar</span>
        </button>

        {/* Center: Primary Nav (desktop) */}
        <nav className="hidden lg:flex items-center">
          <ul className="flex items-center gap-5 xl:gap-8 text-sm font-medium text-[#111111]">
            <li>
              <button
                onClick={() => scrollToId("home")}
                className="opacity-100 font-semibold hover-lift"
                aria-current="page"
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToId("works")}
                className="opacity-80 hover:opacity-100 hover-lift"
              >
                Work
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToId("services")}
                className="opacity-80 hover:opacity-100 hover-lift inline-flex items-center gap-1"
              >
                Services
                <span className="text-[0.75rem] opacity-60">▾</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToId("experience")}
                className="opacity-80 hover:opacity-100 hover-lift"
              >
                Experience
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToId("about")}
                className="opacity-80 hover:opacity-100 hover-lift"
              >
                About
              </button>
            </li>
            <li>
              <button
                onClick={onOpenContact}
                className="opacity-80 hover:opacity-100 hover-lift text-[#111111]"
              >
                Contact
              </button>
            </li>
          </ul>
        </nav>

        {/* Right: Clock chip + Menu button */}
        <div className="flex items-center gap-3">
          {/* Clock Chip */}
          <div className="hidden md:flex lg:hidden xl:flex items-center border border-[#e6e5e2]/80 bg-white/75 backdrop-blur-md rounded-[0.875rem] py-2 px-3 gap-3 text-xs text-[#111111]/70">
            <span className="text-[#111111]/45">Local time</span>
            <span className="min-w-[3.5rem] tabular-nums font-medium text-[#111111]">
              {timeStr}
            </span>
            <span className="text-[#111111]/30">•</span>
            <span className="font-medium text-[#111111]">{dateStr}</span>
          </div>

          {/* Menu Button */}
          <button
            onClick={onOpenMenu}
            className="flex items-center gap-2 border border-[#e6e5e2]/80 bg-white/40 backdrop-blur-md rounded-[0.875rem] py-2 px-3.5 sm:px-4 text-xs font-medium uppercase tracking-wider text-[#111111] hover:bg-white/70 transition-all duration-300 hover:scale-105"
            aria-label="Open navigation menu"
          >
            <GridIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}

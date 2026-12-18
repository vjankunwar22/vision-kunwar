"use client";

import React, { useEffect, useState } from "react";
import { LogoMark } from "./Icons";
import { stopScroll, startScroll } from "@/lib/lenis";

interface PageLoaderProps {
  onReady: () => void;
}

export function PageLoader({ onReady }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    stopScroll();

    const startTime = performance.now();
    const duration = 1300; // FILL_MS = 1300ms

    function easeInOutCubic(t: number) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    let frameId: number;

    function step(currentTime: number) {
      const elapsed = currentTime - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(t);
      const currentVal = Math.round(eased * 100);
      setProgress(currentVal);

      if (t < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            setIsRemoved(true);
            startScroll();
            onReady();
          }, 700);
        }, 80);
      }
    }

    frameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [onReady]);

  if (isRemoved) return null;

  const paddedNum = progress.toString().padStart(3, "0");

  return (
    <div
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center gap-8 bg-[#0a0a0a] text-white rounded-b-[2rem] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting ? "-translate-y-full" : "translate-y-0"
      }`}
      style={{
        boxShadow: isExiting ? "0 20px 40px rgba(0,0,0,0.5)" : "none",
      }}
    >
      {/* Center content */}
      <div
        className={`flex flex-col items-center text-center gap-5 transition-all duration-500 ease-out ${
          isExiting ? "opacity-0 -translate-y-3" : "opacity-100 translate-y-0"
        }`}
      >
        <div className="flex items-center text-2xl sm:text-3xl font-semibold tracking-tight">
          <span>Vision Kunwar</span>
        </div>
        <p className="max-w-[28ch] text-sm text-white/55 leading-relaxed font-normal">
          Full Stack Software Engineer • Production Craft
        </p>
      </div>

      {/* Progress block */}
      <div
        className={`w-[min(22rem,72vw)] flex flex-col gap-3 transition-opacity duration-300 ${
          isExiting ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="h-[1px] w-full bg-white/15 overflow-hidden">
          <div
            className="h-full bg-[#cf8047] transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between items-center text-xs font-medium uppercase tracking-wider text-white/45">
          <span>Loading</span>
          <span className="tabular-nums font-mono text-white/80">{paddedNum}</span>
        </div>
      </div>
    </div>
  );
}

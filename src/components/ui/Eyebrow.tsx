import React from "react";

interface EyebrowProps {
  children: React.ReactNode;
  tone?: "dark" | "light";
  pill?: boolean;
  className?: string;
}

export function Eyebrow({
  children,
  tone = "dark",
  pill = false,
  className = "",
}: EyebrowProps) {
  const isLight = tone === "light";

  return (
    <div
      className={`inline-flex items-center gap-2 text-sm font-medium ${
        isLight ? "text-white/70" : "text-[#111111]/70"
      } ${
        pill
          ? "border border-[#e6e5e2] rounded-full py-1.5 px-4 bg-white/50 backdrop-blur-xs"
          : ""
      } ${className}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
          isLight ? "bg-white/60" : "bg-[#111111]/50"
        }`}
      />
      <span>{children}</span>
    </div>
  );
}

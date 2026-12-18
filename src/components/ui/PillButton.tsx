import React from "react";
import { ArrowRight, ArrowUpRight } from "../Icons";

interface PillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "dark" | "light" | "outline";
  arrow?: "right" | "up-right" | "none";
  href?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
  className?: string;
}

export function PillButton({
  variant = "dark",
  arrow = "none",
  href,
  target,
  rel,
  children,
  className = "",
  onClick,
  ...props
}: PillButtonProps) {
  const baseClasses =
    "group inline-flex items-center rounded-full font-medium text-sm transition-all duration-300 spring-pill select-none";

  const variantClasses = {
    dark: "bg-[#0a0a0a] text-white hover:bg-[#1a1a1a]",
    light: "bg-[#f1f0ee] text-[#111111] hover:bg-[#e3e2df]",
    outline: "border border-[#e6e5e2] bg-transparent text-[#111111] hover:bg-white/60",
  }[variant];

  const paddingClasses =
    arrow !== "none"
      ? "py-1.5 pl-6 pr-1.5 gap-3"
      : "py-3.5 px-7";

  const badgeBg =
    variant === "dark" ? "bg-white text-[#0a0a0a]" : "bg-[#0a0a0a] text-white";

  const content = (
    <>
      <span>{children}</span>
      {arrow !== "none" && (
        <span
          className={`w-9 h-9 rounded-full flex items-center justify-center text-sm shrink-0 transition-transform duration-300 ${badgeBg}`}
        >
          {arrow === "right" ? (
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.75" />
          ) : (
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          )}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={`${baseClasses} ${variantClasses} ${paddingClasses} ${className}`}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={`${baseClasses} ${variantClasses} ${paddingClasses} ${className}`}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  );
}

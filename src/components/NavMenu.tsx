"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LogoMark, CloseIcon } from "./Icons";
import { scrollToId } from "@/lib/lenis";

interface NavMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

const navLinks = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Work", href: "works" },
  { label: "Experience", href: "experience" },
  { label: "Skills", href: "services" },
  { label: "Contact", href: "contact" },
];

export function NavMenu({ isOpen, onClose, onOpenContact }: NavMenuProps) {
  const [timeStr, setTimeStr] = useState("9:41am");

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      const hours = now.getHours();
      const mins = now.getMinutes().toString().padStart(2, "0");
      const meridiem = hours >= 12 ? "pm" : "am";
      const displayHours = hours % 12 || 12;
      setTimeStr(`${displayHours}:${mins}${meridiem}`);
    }

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleLinkClick = (href: string) => {
    onClose();
    if (href === "contact") {
      setTimeout(() => onOpenContact(), 250);
    } else {
      // Scroll smoothly to the target component
      scrollToId(href, { offset: -40, duration: 1.4 });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[115] flex flex-col bg-[#0a0a0a] text-white"
        >
          {/* Top Bar */}
          <div className="shell flex items-center justify-between p-5 sm:px-8 sm:py-6">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="flex items-center text-lg font-semibold tracking-tight"
            >
              <span>Vision Kunwar</span>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="inline-flex items-center gap-2 border border-white/15 rounded-[0.875rem] py-2 px-4 text-xs font-medium uppercase tracking-wider text-white/70 hover:border-white/40 hover:text-white transition-colors cursor-pointer"
            >
              <CloseIcon className="w-3.5 h-3.5" />
              <span>Close</span>
            </motion.button>
          </div>

          {/* Main Nav Items */}
          <div className="shell flex-1 flex flex-col justify-center px-5 sm:px-8 py-8">
            <motion.ul
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: {
                  transition: { staggerChildren: 0.05, delayChildren: 0.1 },
                },
                closed: {
                  transition: { staggerChildren: 0.03, staggerDirection: -1 },
                },
              }}
              className="flex flex-col gap-1 sm:gap-2"
            >
              {navLinks.map((item, i) => (
                <motion.li
                  key={item.label}
                  variants={{
                    open: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                    },
                    closed: {
                      opacity: 0,
                      y: 20,
                      transition: { duration: 0.2 },
                    },
                  }}
                  className="overflow-hidden"
                >
                  <motion.button
                    whileHover={{ x: 12 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    onClick={() => handleLinkClick(item.href)}
                    className="group flex items-baseline gap-4 py-2 sm:py-3 text-left text-4xl sm:text-6xl font-semibold tracking-tight transition-colors w-full cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-normal text-white/30 transition-colors group-hover:text-[#cf8047]">
                      0{i + 1}
                    </span>
                    <span className="text-white/70 transition-colors group-hover:text-white">
                      {item.label}
                    </span>
                  </motion.button>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="shell flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10 p-6 px-5 sm:px-8 text-xs uppercase tracking-wider text-white/45"
          >
            <div>Local time — {timeStr}</div>
            <button
              onClick={() => {
                onClose();
                setTimeout(onOpenContact, 250);
              }}
              className="text-white/70 hover:text-white hover:underline text-left sm:text-right transition-colors font-medium cursor-pointer"
            >
              Start a project →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

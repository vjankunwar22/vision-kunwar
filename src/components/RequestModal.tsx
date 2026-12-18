"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CloseIcon, LogoMark } from "./Icons";
import { PillButton } from "./ui/PillButton";

interface RequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RequestModal({ isOpen, onClose }: RequestModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 600);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setIsSuccess(false);
      setName("");
      setEmail("");
      setMessage("");
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          onClick={handleClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center p-4 bg-[#111111]/40 backdrop-blur-md"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", damping: 28, stiffness: 350 }}
            className="relative w-full max-w-[32rem] overflow-hidden rounded-[2rem] bg-white p-6 sm:p-8 shadow-2xl ring-1 ring-[#e6e5e2] text-[#111111]"
          >
            {/* Top-Right Close Button */}
            <button
              onClick={handleClose}
              className="absolute right-4 top-4 sm:right-6 sm:top-6 w-9 h-9 rounded-full bg-[#f1f0ee] text-[#111111]/60 flex items-center justify-center hover:bg-[#e3e2df] hover:text-[#111111] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <CloseIcon className="w-4 h-4" />
            </button>

            {isSuccess ? (
              /* Success State */
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center text-center py-8 gap-4"
              >
                <div className="w-14 h-14 rounded-full bg-[#0a0a0a] text-[#cf8047] flex items-center justify-center shadow-lg">
                  <LogoMark className="w-7 h-7 fill-current" />
                </div>

                <h3 className="text-2xl font-semibold tracking-tight text-[#111111]">
                  Message received
                </h3>

                <p className="max-w-[32ch] text-sm text-[#111111]/60 leading-relaxed font-normal">
                  Thanks for reaching out — Vision will get back to you within one business day.
                </p>

                <div className="mt-4">
                  <PillButton variant="dark" onClick={handleClose}>
                    Close
                  </PillButton>
                </div>
              </motion.div>
            ) : (
              /* Form State */
              <div>
                <div className="mb-6">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#b15f2c] mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#b15f2c]" />
                    <span>Get in touch</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                    Tell Vision what you&apos;re building.
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-[0.75rem] font-medium uppercase tracking-wider text-[#111111]/50 mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full border border-[#e6e5e2] bg-[#f1f0ee]/50 rounded-[0.875rem] px-4 py-3 text-sm text-[#111111] outline-none transition focus:border-[#111111]/30 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[0.75rem] font-medium uppercase tracking-wider text-[#111111]/50 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full border border-[#e6e5e2] bg-[#f1f0ee]/50 rounded-[0.875rem] px-4 py-3 text-sm text-[#111111] outline-none transition focus:border-[#111111]/30 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[0.75rem] font-medium uppercase tracking-wider text-[#111111]/50 mb-1.5">
                      Project
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="A few words about your project, timeline, and goals."
                      className="w-full border border-[#e6e5e2] bg-[#f1f0ee]/50 rounded-[0.875rem] px-4 py-3 text-sm text-[#111111] outline-none transition focus:border-[#111111]/30 focus:bg-white resize-none"
                    />
                  </div>

                  <div className="mt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <span className="text-xs text-[#111111]/45">
                      Vision replies within one business day.
                    </span>

                    <PillButton
                      type="submit"
                      variant="dark"
                      arrow="up-right"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending…" : "Send message"}
                    </PillButton>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

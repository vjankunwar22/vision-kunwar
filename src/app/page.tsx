"use client";

import React, { useEffect, useState } from "react";
import { initLenis, stopScroll, startScroll } from "@/lib/lenis";
import { PageLoader } from "@/components/PageLoader";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { CreateBand } from "@/components/CreateBand";
import { Portfolio } from "@/components/Portfolio";
import { Experience } from "@/components/Experience";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { Footer } from "@/components/Footer";
import { NavMenu } from "@/components/NavMenu";
import { RequestModal } from "@/components/RequestModal";

export default function Home() {
  const [ready, setReady] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    initLenis();
  }, []);

  const handleOpenMenu = () => {
    stopScroll();
    setIsMenuOpen(true);
  };

  const handleCloseMenu = () => {
    startScroll();
    setIsMenuOpen(false);
  };

  const handleOpenContact = () => {
    stopScroll();
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    startScroll();
    setIsContactOpen(false);
  };

  return (
    <>
      {/* 1. PageLoader */}
      <PageLoader onReady={() => setReady(true)} />

      {/* 2. Fixed Overlay Header */}
      <Header
        ready={ready}
        onOpenMenu={handleOpenMenu}
        onOpenContact={handleOpenContact}
      />

      {/* 3. Main Sections in DOM order: Hero -> About -> CreateBand -> Portfolio -> Experience -> Services -> Stats */}
      <main id="main">
        <Hero ready={ready} onOpenContact={handleOpenContact} />
        <About />
        <CreateBand />
        <Portfolio />
        <Experience />
        <Services />
        <Stats />
      </main>

      {/* 4. Footer */}
      <Footer onOpenContact={handleOpenContact} />

      {/* 5. NavMenu Overlay */}
      <NavMenu
        isOpen={isMenuOpen}
        onClose={handleCloseMenu}
        onOpenContact={handleOpenContact}
      />

      {/* 6. Request Modal */}
      <RequestModal
        isOpen={isContactOpen}
        onClose={handleCloseContact}
      />
    </>
  );
}

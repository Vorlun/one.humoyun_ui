"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/widgets/navbar";
import { HeroSection } from "@/widgets/hero";
import { CommandPalette } from "@/features/command-palette";
import { InteractiveCVModal } from "@/features/cv-modal";
import { useSound } from "@/features/sound-toggle";
import EducationDetailModal from "@/components/modals/EducationDetailModal";
import AboutMeModal from "@/components/modals/AboutMeModal";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [educationModalOpen, setEducationModalOpen] = useState(false);
  const [aboutMeModalOpen, setAboutMeModalOpen] = useState(false);
  const [activeColor, setActiveColor] = useState("#38bdf8");
  const { isMuted, toggleSound } = useSound();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="relative min-h-screen w-full bg-[#05070d] text-slate-100 flex flex-col selection:bg-cyan-500/30 selection:text-white">
      {/* Universal Navigation Bar with Dynamic Celestial Color Synchronizer */}
      <Navbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenCV={() => setCvModalOpen(true)}
        onOpenEducation={() => setEducationModalOpen(true)}
        onOpenAboutMe={() => setAboutMeModalOpen(true)}
        isMuted={isMuted}
        onToggleSound={toggleSound}
        activeColor={activeColor}
      />

      {/* Hero Section with Interactive 3D Solar System & Minimal Text */}
      <HeroSection
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenCV={() => setCvModalOpen(true)}
        onActiveColorChange={setActiveColor}
      />

      {/* Global Contact Form Section with Direct Channels & Message Dispatch */}
      <div className="relative z-10 bg-[#05070d]">
        <ContactSection />
      </div>

      {/* Enterprise System Telemetry Footer */}
      <div className="relative z-10 bg-[#05070d]">
        <Footer activeColor={activeColor} />
      </div>

      {/* Global Interactive Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenCV={() => setCvModalOpen(true)}
        isMuted={isMuted}
        onToggleSound={toggleSound}
      />

      {/* Interactive CV Modal */}
      <InteractiveCVModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />

      {/* Education Deep-Dive Modal (TATU AI & Najot Ta'lim FullStack) */}
      <EducationDetailModal
        isOpen={educationModalOpen}
        onClose={() => setEducationModalOpen(false)}
      />

      {/* About Me Comprehensive Dossier Modal */}
      <AboutMeModal
        isOpen={aboutMeModalOpen}
        onClose={() => setAboutMeModalOpen(false)}
        onOpenCV={() => {
          setAboutMeModalOpen(false);
          setCvModalOpen(true);
        }}
      />
    </main>
  );
}


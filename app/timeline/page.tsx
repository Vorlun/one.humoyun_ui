"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/widgets/navbar";
import { Footer } from "@/widgets/footer";
import { TimelineSection } from "@/widgets/timeline";
import { CommandPalette } from "@/features/command-palette";
import { InteractiveCVModal } from "@/features/cv-modal";
import { useSound } from "@/features/sound-toggle";
import { AmbientQuantumBackground } from "@/components/background/AmbientQuantumBackground";

export default function TimelinePage() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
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
    <main className="relative min-h-screen bg-[#07090E] text-slate-100 flex flex-col selection:bg-cyan-500/30 selection:text-white pt-16">
      <AmbientQuantumBackground />
      <Navbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenCV={() => setCvModalOpen(true)}
        isMuted={isMuted}
        onToggleSound={toggleSound}
      />

      <div className="flex-1">
        <TimelineSection />
      </div>

      <Footer />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenCV={() => setCvModalOpen(true)}
        isMuted={isMuted}
        onToggleSound={toggleSound}
      />

      <InteractiveCVModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />
    </main>
  );
}

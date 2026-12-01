"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import { SOLAR_PLANETS } from "../3d/solarPlanets";

const SolarSystemCanvas = dynamic(() => import("../3d/SolarSystemCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-screen bg-[#05070d] bg-[radial-gradient(circle_at_70%_40%,rgba(56,189,248,0.08),transparent_65%)]" />
  ),
});
import {
  getSolarSystemData,
  getContactData,
  PlanetNode,
} from "@/ui/data/solarSystemData";
import { sound } from "@/ui/lib/sound";
import { useSmoothScroll } from "@/ui/providers/SmoothScrollProvider";
import { useLanguage } from "@/providers/LanguageProvider";
import { getTranslations } from "@/ui/data/translations";
import {
  Download,
  Mail,
  ArrowRight,
  ArrowLeft,
  Orbit,
  Play,
  Pause,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TelegramIcon } from "../common/BrandIcons";
import BrandLogo from "../common/BrandLogo";
import SunTelemetryCard from "./SunTelemetryCard";

interface HeroSectionProps {
  onOpenCommandPalette?: () => void;
  onOpenCV?: () => void;
  onActiveColorChange?: (color: string) => void;
}

export default function HeroSection({
  onActiveColorChange,
}: HeroSectionProps) {
  const lenis = useSmoothScroll();
  const { language } = useLanguage();
  const t = getTranslations(language);

  const solarData = getSolarSystemData(language);
  const contactData = getContactData(language);

  const [activeStage, setActiveStage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const speedMultiplier = 1.0;
  const progressSpanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const maxScroll =
            document.documentElement.scrollHeight - window.innerHeight;
          const currentScroll = window.scrollY;
          const progress =
            maxScroll > 0 ? Math.min(Math.max(currentScroll / maxScroll, 0), 1) : 0;

          if (progressSpanRef.current) {
            progressSpanRef.current.textContent = `${Math.round(
              progress * 100
            )}% ${t.hero.traversed}`;
          }

          // Calculate stage:
          // 0: Genesis Overview (< 0.06)
          // 1: Step 01 - The Sun / Solar Core (0.06 to 0.16)
          // 2..9: Mercury through Neptune (0.16 to 0.90)
          // 10: Final Return Panorama (>= 0.90)
          let nextStage = 0;
          if (progress < 0.06) {
            nextStage = 0;
          } else if (progress < 0.16) {
            nextStage = 1;
          } else if (progress >= 0.90) {
            nextStage = 10;
          } else {
            const planetSpan = (0.90 - 0.16) / SOLAR_PLANETS.length;
            const pIdx = Math.min(
              Math.floor((progress - 0.16) / planetSpan),
              SOLAR_PLANETS.length - 1
            );
            nextStage = pIdx + 2;
          }

          setActiveStage((prev) => (prev !== nextStage ? nextStage : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [t.hero.traversed]);

  const scrollToStage = useCallback(
    (stageIdx: number) => {
      sound.playClick();
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      let targetProgress = 0;
      if (stageIdx === 0) targetProgress = 0;
      else if (stageIdx === 1) targetProgress = 0.1;
      else if (stageIdx === 10) targetProgress = 0.95;
      else {
        const planetSpan = (0.90 - 0.16) / SOLAR_PLANETS.length;
        targetProgress = 0.16 + (stageIdx - 2 + 0.5) * planetSpan;
      }
      const targetY = targetProgress * maxScroll;
      if (lenis) {
        lenis.scrollTo(targetY, { duration: 1.2 });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: "smooth",
        });
      }
    },
    [lenis]
  );

  // Keyboard Navigation: ArrowDown/PageDown to next stage, ArrowUp/PageUp to previous stage
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        scrollToStage(Math.min(10, activeStage + 1));
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        scrollToStage(Math.max(0, activeStage - 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeStage, scrollToStage]);

  // Determine active node (Sun or 8 Planets)
  const isOverviewStage = activeStage === 0 || activeStage === 10;
  const activeNode: PlanetNode | null =
    activeStage >= 1 && activeStage <= 9 ? solarData[activeStage - 1] : null;

  const nodeColor =
    activeStage === 1
      ? "#f59e0b"
      : activeStage >= 2 && activeStage <= 9
      ? SOLAR_PLANETS[activeStage - 2].colorHex
      : "#38bdf8";

  useEffect(() => {
    onActiveColorChange?.(nodeColor);
    document.documentElement.style.setProperty("--planet-accent", nodeColor);
  }, [nodeColor, onActiveColorChange]);

  return (
    <div className="relative w-full min-h-[850vh] bg-[#05070d]">
      {/* Fixed 3D Canvas Background that responds to scroll and direct 3D raycast clicks */}
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <SolarSystemCanvas
          scrollProgress={0}
          activeStage={activeStage}
          onSelectStage={scrollToStage}
          isPaused={isPaused}
          speedMultiplier={speedMultiplier}
        />
      </div>

      {/* Subtle radial space vignette */}
      <div className="fixed inset-0 z-1 bg-radial-gradient from-transparent via-[#05070d]/20 to-[#05070d]/80 pointer-events-none" />

      {/* ========================================================
          STICKY HUD OVERLAYS THAT TRANSFORM BASED ON SCROLL / FOCUS
         ======================================================== */}
      <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between pt-24 pb-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto w-full h-full flex flex-col justify-between pointer-events-none">
          {/* --------------------------------------------------------
              STAGE 0 & 10: GLOBAL SOLAR SYSTEM OVERVIEW & CONTACT DOSSIER
              Zoom-Out panorama with direct resume downloads and contacts
             -------------------------------------------------------- */}
          {isOverviewStage && (
            <div className="max-w-lg lg:max-w-xl pointer-events-auto my-auto animate-in fade-in duration-500">
              <div className="bg-[#060b19]/65 backdrop-blur-2xl border-t border-l border-b border-r border-t-white/15 border-l-white/15 border-b-white/5 border-r-white/5 hover:border-t-sky-400/35 hover:border-l-sky-400/35 rounded-3xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative overflow-hidden transition-all duration-300">
                {/* Subtle top accent gradient */}
                <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-sky-400/70 to-transparent" />

                {/* Minimal Status Pill + Brand Mark */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-mono whitespace-nowrap">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span>{t.hero.statusAvailable}</span>
                  </div>
                  <BrandLogo size={52} variant="mark" accentColor="#38bdf8" className="rounded-2xl" />
                </div>

                {/* Developer Headline */}
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-2 font-sans leading-tight">
                  Humoyun{" "}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-sky-300 to-amber-300 font-semibold">
                    (Vorlun)
                  </span>
                </h1>

                {/* Role and Location */}
                <div className="flex items-center gap-2 mb-4 text-cyan-300 font-mono text-xs sm:text-sm">
                  <span className="font-semibold text-slate-200">
                    {contactData.headline}
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-400">{contactData.location}</span>
                </div>

                {/* Clean Tagline */}
                <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed mb-6">
                  {t.hero.tagline}
                </p>

                {/* Action Buttons: 2 Unique Primary actions */}
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <button
                    onClick={() => scrollToStage(1)}
                    onMouseEnter={() => sound.playHover()}
                    className="px-5 py-2.5 rounded-xl bg-linear-to-r from-cyan-400 via-cyan-500 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-slate-950 font-mono font-bold text-xs sm:text-sm tracking-wide transition-all duration-200 shadow-lg shadow-cyan-500/25 hover:shadow-[0_0_28px_rgba(6,182,212,0.45)] hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer active:scale-98 whitespace-nowrap"
                  >
                    <span>{t.hero.inspectNodes}</span>
                    <ArrowRight className="w-4 h-4 text-slate-950 shrink-0" />
                  </button>

                  <a
                    href="/cv_ats.pdf"
                    download="Humoyun_Ruzimuratov_CV_ATS.pdf"
                    onClick={() => sound.playSuccess()}
                    onMouseEnter={() => sound.playHover()}
                    className="px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-white font-mono text-xs font-medium transition-all duration-200 backdrop-blur-md flex items-center gap-2 cursor-pointer whitespace-nowrap hover:-translate-y-0.5"
                    aria-label="Download Resume (PDF)"
                  >
                    <Download className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{t.hero.downloadAts}</span>
                  </a>
                </div>

                {/* Social Connect Icons Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <a
                      href={contactData.contacts.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => sound.playHover()}
                      aria-label="GitHub profile"
                      className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25 text-slate-300 hover:text-white hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200 cursor-pointer"
                      title="GitHub (github.com/vorlun)"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>

                    <a
                      href={contactData.contacts.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => sound.playHover()}
                      aria-label="Telegram profile"
                      className="w-9 h-9 rounded-xl bg-white/5 hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/40 text-slate-300 hover:text-sky-300 hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200 cursor-pointer"
                      title="Telegram (@vorlun)"
                    >
                      <TelegramIcon className="w-4 h-4" />
                    </a>

                    <a
                      href={contactData.contacts.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => sound.playHover()}
                      aria-label="LinkedIn profile"
                      className="w-9 h-9 rounded-xl bg-white/5 hover:bg-blue-500/20 border border-white/10 hover:border-blue-400/40 text-slate-300 hover:text-blue-300 hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200 cursor-pointer"
                      title="LinkedIn (Humoyun Vorlun)"
                    >
                      <LinkedinIcon className="w-4 h-4" />
                    </a>

                    <a
                      href={`mailto:${contactData.contacts.email}`}
                      onMouseEnter={() => sound.playHover()}
                      aria-label={`Send email to ${contactData.contacts.email}`}
                      className="w-9 h-9 rounded-xl bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-cyan-300 hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200 cursor-pointer"
                      title={`Email (${contactData.contacts.email})`}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Clean Subtle Scroll Prompt */}
                  <div className="text-[11px] font-mono text-slate-300 flex items-center gap-1.5">
                    <span>{t.hero.scrollPrompt}</span>
                    <span className="text-cyan-400 animate-bounce">↓</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* --------------------------------------------------------
              STAGE 1: DEDICATED SUN / STAR ANCHOR SCI-FI TELEMETRY HUD
             -------------------------------------------------------- */}
          {activeStage === 1 && (
            <SunTelemetryCard
              onClose={() => scrollToStage(10)}
              onExploreMercury={() => scrollToStage(2)}
              onReturnToCore={() => scrollToStage(0)}
              onContactUplink={() => scrollToStage(10)}
            />
          )}

          {/* --------------------------------------------------------
              STAGES 2 to 9: PLANETARY FOCUSED INFORMATION CARD (ZOOM-IN)
              Displays exact PlanetNode: role, category, headline, details, desc
             -------------------------------------------------------- */}
          {activeStage >= 2 && activeStage <= 9 && activeNode && (
            <div className="max-w-xl lg:max-w-2xl pointer-events-auto my-auto animate-in fade-in slide-in-from-left-6 duration-400">
              <div
                className="bg-slate-950/85 backdrop-blur-2xl border rounded-3xl p-7 sm:p-9 shadow-2xl relative overflow-hidden group transition-all duration-300"
                style={{
                  borderColor: `${nodeColor}45`,
                  boxShadow: `0 0 35px ${nodeColor}20, 0 8px 32px rgba(0,0,0,0.7)`,
                }}
              >
                {/* Glowing Top Accent Line matching Planet Color */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 transition-all duration-300"
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, ${nodeColor}80 25%, ${nodeColor} 50%, ${nodeColor}80 75%, transparent 100%)`,
                    boxShadow: `0 0 10px ${nodeColor}80`,
                  }}
                />

                {/* Node Identification Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3.5 h-3.5 rounded-full shadow-lg transition-all duration-300"
                      style={{
                        backgroundColor: nodeColor,
                        boxShadow: `0 0 16px ${nodeColor}`,
                      }}
                    />
                    <span className="font-mono font-bold text-white tracking-widest text-base">
                      {activeNode.name.toUpperCase()}
                    </span>
                    <span
                      className="text-xs font-mono px-2.5 py-0.5 rounded-full border transition-colors duration-300"
                      style={{
                        backgroundColor: `${nodeColor}15`,
                        borderColor: `${nodeColor}40`,
                        color: nodeColor,
                      }}
                    >
                      {activeNode.role}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-lg">
                      {t.hero.node} 0{activeStage} / 09
                    </span>
                    <button
                      onClick={() => scrollToStage(10)}
                      onMouseEnter={() => sound.playHover()}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white transition-colors cursor-pointer"
                      title={`${t.hero.overview} (Zoom-Out)`}
                      aria-label="Close card and return to overview"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Category & Headline */}
                <div
                  className="text-xs font-mono font-semibold uppercase tracking-wider mb-1 transition-colors duration-300"
                  style={{ color: nodeColor }}
                >
                  {activeNode.category}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-sans text-white mb-3 leading-tight">
                  {activeNode.headline}
                </h3>

                {/* Narrative Description */}
                <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed mb-5">
                  {activeNode.description}
                </p>

                {/* Key Details & Competencies List */}
                <div className="space-y-2 mb-6">
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">
                    {t.hero.keyCompetencies}
                  </div>
                  {activeNode.details.map((detail, dIdx) => (
                    <div
                      key={dIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 bg-white/3 border border-white/5 rounded-xl px-3.5 py-2.5 backdrop-blur-md"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5 transition-colors duration-300"
                        style={{ color: nodeColor }}
                      />
                      <span className="leading-snug">{detail}</span>
                    </div>
                  ))}
                </div>

                {/* Card Footer Controls: Overview + Traversal */}
                <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                  <button
                    onClick={() => scrollToStage(10)}
                    onMouseEnter={() => sound.playHover()}
                    className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-300 hover:text-white font-mono text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                    title={t.hero.overview}
                  >
                    <Orbit
                      className="w-3.5 h-3.5 transition-colors duration-300"
                      style={{ color: nodeColor }}
                    />
                    <span>{t.hero.overview}</span>
                  </button>

                  <button
                    onClick={() => scrollToStage(Math.max(0, activeStage - 1))}
                    onMouseEnter={() => sound.playHover()}
                    className="px-3 py-2 rounded-xl bg-white/4 hover:bg-white/8 border border-white/10 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1 transition-all cursor-pointer ml-auto"
                    title={t.hero.prev}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.hero.prev}</span>
                  </button>

                  <button
                    onClick={() =>
                      scrollToStage(activeStage === 9 ? 10 : activeStage + 1)
                    }
                    onMouseEnter={() => sound.playHover()}
                    className="px-4 py-2 rounded-xl border text-xs font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm hover:scale-102"
                    style={{
                      backgroundColor: `${nodeColor}25`,
                      borderColor: `${nodeColor}50`,
                      color: nodeColor,
                      boxShadow: `0 0 14px ${nodeColor}25`,
                    }}
                    title={t.hero.next}
                  >
                    <span>{t.hero.next}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              CLEAN FLOATING ORBIT DOCK (BOTTOM CENTER)
             ======================================================== */}
          <div className="w-full flex items-center justify-center pointer-events-auto">
            <div
              className="bg-slate-950/85 backdrop-blur-xl border px-3 sm:px-5 py-2 rounded-2xl sm:rounded-full shadow-2xl flex items-center gap-2 sm:gap-4 max-w-[calc(100vw-1.5rem)] transition-all duration-300"
              style={{
                borderColor: `${nodeColor}45`,
                boxShadow: `0 0 25px ${nodeColor}20, 0 8px 32px rgba(0,0,0,0.6)`,
              }}
            >
              {/* Play/Pause Button */}
              <button
                onClick={() => {
                  sound.playClick();
                  setIsPaused((prev) => !prev);
                }}
                onMouseEnter={() => sound.playHover()}
                className="p-1.5 rounded-xl hover:bg-white/10 text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0"
                title={isPaused ? t.hero.resumeSimulation : t.hero.pauseSimulation}
                aria-label="Pause/Resume Simulation"
              >
                {isPaused ? (
                  <Play className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Pause className="w-3.5 h-3.5 transition-colors duration-300" style={{ color: nodeColor }} />
                )}
              </button>

              <div className="h-4 w-px bg-white/15 shrink-0" />

              {/* Active Stage Label */}
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-200 min-w-0 shrink">
                <span
                  className="w-2 h-2 rounded-full shrink-0 transition-all duration-300"
                  style={{
                    backgroundColor: nodeColor,
                    boxShadow: `0 0 8px ${nodeColor}`,
                  }}
                />
                <span
                  className="font-semibold transition-colors duration-300 truncate max-w-[125px] sm:max-w-none"
                  style={{
                    color: activeStage !== 0 && activeStage !== 10 ? nodeColor : "#ffffff",
                  }}
                >
                  {activeNode
                    ? activeNode.name
                    : activeStage === 10
                    ? t.hero.overview
                    : t.hero.solarPanorama}
                </span>
                <span className="text-slate-400 hidden sm:inline">•</span>
                <span ref={progressSpanRef} className="text-slate-300 text-[11px] hidden sm:inline whitespace-nowrap">
                  0% {t.hero.traversed}
                </span>
              </div>

              <div className="h-4 w-px bg-white/15 shrink-0 hidden md:block" />

              {/* Miniature Planet Dots Bar */}
              <div className="hidden md:flex items-center gap-1.5 shrink-0">
                {/* Stage 0: Overview */}
                <button
                  onClick={() => scrollToStage(0)}
                  onMouseEnter={() => sound.playHover()}
                  aria-label={t.hero.overview}
                  className={`group relative transition-all duration-200 rounded-full cursor-pointer flex items-center justify-center ${
                    activeStage === 0
                      ? "px-2 py-0.5 bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 text-[10px] font-mono font-bold"
                      : "w-2.5 h-2.5 bg-white/25 hover:bg-white/60"
                  }`}
                >
                  {activeStage === 0 ? t.hero.overview : null}
                  <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-slate-900/95 border border-white/15 text-[11px] font-mono text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl z-40">
                    {t.hero.overview}
                  </span>
                </button>

                {/* Stage 1: Sun */}
                <button
                  onClick={() => scrollToStage(1)}
                  onMouseEnter={() => sound.playHover()}
                  aria-label={solarData[0]?.name || "Sun"}
                  className={`group relative transition-all duration-200 rounded-full cursor-pointer flex items-center justify-center ${
                    activeStage === 1
                      ? "px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-400/40 text-[10px] font-mono font-bold"
                      : "w-2.5 h-2.5 bg-amber-400/75 hover:bg-amber-300 hover:scale-125"
                  }`}
                >
                  {activeStage === 1 ? (solarData[0]?.name || "Sun") : null}
                  <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-slate-900/95 border border-white/15 text-[11px] font-mono text-amber-200 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl z-40">
                    {solarData[0]?.name || "Sun"}
                  </span>
                </button>

                {/* Stages 2-9: Mercury to Neptune */}
                {SOLAR_PLANETS.map((planet, idx) => {
                  const stageNum = idx + 2;
                  const isActive = activeStage === stageNum;
                  const planetName = solarData[idx + 1]?.name || planet.name;

                  return (
                    <button
                      key={planet.name}
                      onClick={() => scrollToStage(stageNum)}
                      onMouseEnter={() => sound.playHover()}
                      aria-label={planetName}
                      className={`group relative transition-all duration-200 rounded-full cursor-pointer flex items-center justify-center ${
                        isActive
                          ? "px-2 py-0.5 bg-white/15 text-white border text-[10px] font-mono font-bold"
                          : "w-2.5 h-2.5 hover:scale-125"
                      }`}
                      style={{
                        backgroundColor: isActive ? `${planet.colorHex}25` : planet.colorHex,
                        borderColor: isActive ? `${planet.colorHex}80` : "transparent",
                        color: isActive ? planet.colorHex : "transparent",
                        boxShadow: isActive ? `0 0 12px ${planet.colorHex}66` : "none",
                      }}
                    >
                      {isActive ? planetName : null}
                      <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-slate-900/95 border border-white/15 text-[11px] font-mono text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl z-40">
                        {planetName}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="h-4 w-px bg-white/15 shrink-0" />

              {/* Prev / Next Chevrons */}
              <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
                <button
                  onClick={() => scrollToStage(Math.max(0, activeStage - 1))}
                  onMouseEnter={() => sound.playHover()}
                  disabled={activeStage === 0}
                  aria-label={t.hero.prev}
                  className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  title={t.hero.prev}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <span
                  className="text-[11px] font-mono px-1 transition-colors duration-300 tabular-nums"
                  style={{ color: nodeColor }}
                >
                  {activeStage + 1}/11
                </span>

                <button
                  onClick={() => scrollToStage(Math.min(10, activeStage + 1))}
                  onMouseEnter={() => sound.playHover()}
                  disabled={activeStage === 10}
                  aria-label={t.hero.next}
                  className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  title={t.hero.next}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { sound } from "@/ui/lib/sound";
import { useLanguage, type Language } from "@/providers/LanguageProvider";
import { getTranslations } from "@/ui/data/translations";
import {
  Command,
  FileText,
  Volume2,
  VolumeX,
  Menu,
  X,
  Download,
  Languages,
} from "lucide-react";
import BrandLogo from "../common/BrandLogo";

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onOpenCV: () => void;
  onOpenEducation?: () => void;
  onOpenAboutMe?: () => void;
  isMuted: boolean;
  onToggleSound: () => void;
  activeColor?: string;
}

const VISION_GLASS_ISLAND =
  "bg-[#060b19]/70 backdrop-blur-2xl border-t border-l border-b border-r border-t-white/15 border-l-white/15 border-b-white/5 border-r-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.6)]";

export default function Navbar({
  onOpenCommandPalette,
  onOpenCV,
  onOpenEducation,
  onOpenAboutMe,
  isMuted,
  onToggleSound,
  activeColor = "#38bdf8",
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const t = getTranslations(language);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    const handleHashChange = () => {
      setActiveHash(window.location.hash);
    };

    handleHashChange();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const navItems = [
    {
      label: t.navbar.solarCore,
      href: "/",
      isCore: true,
    },
    {
      label: t.navbar.projects,
      href: "/projects",
    },
    {
      label: t.navbar.certifications,
      href: "/timeline#certifications",
    },
    {
      label: t.navbar.experience,
      href: "/timeline#experience",
    },
    {
      label: t.navbar.education,
      onClick: onOpenEducation,
      href: onOpenEducation ? undefined : "/timeline#education",
    },
    {
      label: t.navbar.aboutMe,
      onClick: onOpenAboutMe,
      href: onOpenAboutMe ? undefined : "/#about",
    },
    {
      label: t.navbar.contact,
      href: "/contact",
    },
  ];

  const isNavItemActive = (href?: string) => {
    if (!href) return false;
    if (href === "/") return pathname === "/";
    if (href.startsWith("/timeline#")) {
      if (pathname !== "/timeline") return false;
      const hashPart = href.slice(href.indexOf("#"));
      if (!activeHash) return href === "/timeline#experience";
      return activeHash === hashPart;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const languagesList: Language[] = ["en", "uz", "ru"];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 pointer-events-none transition-all duration-300 ${
        scrolled ? "py-2.5" : "py-3.5 sm:py-4"
      }`}
    >
      {/* Dynamic top Event Horizon light beam matching current celestial body */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-80 transition-all duration-500 pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${activeColor}45 20%, ${activeColor} 50%, ${activeColor}45 80%, transparent 100%)`,
          boxShadow: `0 0 14px ${activeColor}85`,
        }}
      />

      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2.5 xl:gap-4">
          {/* 1. LEFT FLOATING ISLAND: Brand Logo & Live Orbital Status */}
          <Link
            href="/"
            onClick={() => sound.playClick()}
            onMouseEnter={() => sound.playHover()}
            className={`pointer-events-auto flex items-center gap-2.5 sm:gap-3 px-2.5 sm:px-3.5 py-1.5 rounded-2xl ${VISION_GLASS_ISLAND} group cursor-pointer shrink-0 transition-all duration-200 hover:border-t-white/25 hover:border-l-white/25`}
          >
            <BrandLogo
              size={42}
              variant="mark"
              accentColor={activeColor}
              className="rounded-xl group-hover:scale-105"
            />
            <div className="flex flex-col leading-tight">
              <div className="flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold tracking-tight text-white whitespace-nowrap">
                <span>HUMOYUN</span>
                <span style={{ color: activeColor }}>/</span>
                <span className="text-slate-400 group-hover:text-slate-200 transition-colors font-medium">
                  VORLUN
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider uppercase whitespace-nowrap text-slate-300 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.9)] shrink-0" />
                <span className="text-sky-300/90">ORBITAL SYS</span>
                <span className="text-slate-500">•</span>
                <span className="text-emerald-400 font-semibold">ONLINE</span>
              </div>
            </div>
          </Link>

          {/* 2. CENTER FLOATING ISLAND: VisionOS Navigation Capsule */}
          <nav
            className={`pointer-events-auto hidden xl:flex items-center gap-1 px-2 py-1.5 rounded-full ${VISION_GLASS_ISLAND} shrink-0`}
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => {
              const isActive = isNavItemActive(item.href);
              if (item.onClick) {
                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      sound.playClick();
                      item.onClick?.();
                    }}
                    onMouseEnter={() => sound.playHover()}
                    className="relative px-3 py-1.5 text-xs font-mono rounded-full text-slate-300 hover:bg-white/5 hover:text-white transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {item.label}
                  </button>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href || "#"}
                  onClick={() => {
                    sound.playClick();
                    if (item.href?.includes("#")) {
                      setActiveHash(item.href.slice(item.href.indexOf("#")));
                    }
                    if (item.isCore && pathname === "/") {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  onMouseEnter={() => sound.playHover()}
                  className={`relative px-3 py-1.5 text-xs font-mono rounded-full flex items-center gap-1.5 transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? "text-sky-300 font-semibold"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-sky-500/15 border border-sky-400/30 shadow-[0_0_20px_rgba(56,189,248,0.2)]"
                    />
                  )}
                  {isActive && (
                    <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.95)] shrink-0" />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* 3. RIGHT FLOATING ISLAND: Utilities (Lang, Cmd+K, Sound, Interactive CV) */}
          <div
            className={`pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 rounded-2xl ${VISION_GLASS_ISLAND} shrink-0`}
          >
            {/* Desktop Language Switcher: EN | UZ | RU */}
            <div className="hidden sm:flex items-center p-0.5 rounded-xl bg-white/[0.04] border border-white/10 shrink-0">
              {languagesList.map((lang) => {
                const isActive = language === lang;
                return (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    onMouseEnter={() => sound.playHover()}
                    className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold uppercase transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "bg-sky-500/20 border border-sky-400/40 text-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.2)]"
                        : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                    }`}
                    title={`Switch to ${lang.toUpperCase()}`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                sound.playClick();
                onOpenCommandPalette();
              }}
              onMouseEnter={() => sound.playHover()}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
              title="Command Palette (Cmd+K)"
              aria-label="Open Command Palette"
            >
              <Command className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <kbd className="hidden sm:inline px-1.5 py-0.5 rounded text-[10px] leading-none bg-sky-500/15 text-sky-300 border border-sky-400/20">
                K
              </kbd>
            </button>

            <button
              onClick={onToggleSound}
              onMouseEnter={() => sound.playHover()}
              className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-all duration-200 cursor-pointer shrink-0"
              title={isMuted ? "Enable Sound Effects" : "Mute Sound Effects"}
              aria-label="Toggle Sound"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-slate-500" />
              ) : (
                <Volume2 className="w-4 h-4 text-sky-400" />
              )}
            </button>

            {/* Premium Interactive CV Action */}
            <button
              onClick={() => {
                sound.playClick();
                onOpenCV();
              }}
              onMouseEnter={() => sound.playHover()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-sky-500/20 to-indigo-500/20 border border-sky-400/40 text-sky-200 hover:text-white hover:border-sky-300 hover:shadow-[0_0_24px_rgba(56,189,248,0.35)] text-xs font-mono font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5 text-sky-300 shrink-0" />
              <span>{t.navbar.interactiveCv}</span>
            </button>

            {/* Mobile / Tablet Hamburger Button */}
            <button
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen((prev) => !prev);
              }}
              className="xl:hidden w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 hover:text-white transition-all duration-200 cursor-pointer shrink-0"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet VisionOS Glass Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto xl:hidden mx-3 sm:mx-6 mt-2.5 rounded-2xl bg-[#060b19]/85 backdrop-blur-2xl border-t border-l border-b border-r border-t-white/15 border-l-white/15 border-b-white/5 border-r-white/5 shadow-[0_16px_48px_rgba(0,0,0,0.75)] p-4 space-y-3"
          >
            {/* Mobile Language Switcher */}
            <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
              <span className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5 text-sky-400" />
                <span>Language:</span>
              </span>
              <div className="flex items-center p-0.5 rounded-xl bg-white/[0.04] border border-white/10">
                {languagesList.map((lang) => {
                  const isActive = language === lang;
                  return (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                        isActive
                          ? "bg-sky-500/20 border border-sky-400/40 text-sky-300"
                          : "text-slate-400 hover:text-white border border-transparent"
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {navItems.map((item) => {
                const isActive = isNavItemActive(item.href);
                if (item.onClick) {
                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        sound.playClick();
                        setMobileMenuOpen(false);
                        item.onClick?.();
                      }}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-mono text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-200 cursor-pointer"
                    >
                      {item.label}
                    </button>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href || "#"}
                    onClick={() => {
                      sound.playClick();
                      setMobileMenuOpen(false);
                      if (item.href?.includes("#")) {
                        setActiveHash(item.href.slice(item.href.indexOf("#")));
                      }
                      if (item.isCore && pathname === "/") {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                    className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-mono transition-all duration-200 ${
                      isActive
                        ? "bg-sky-500/15 border border-sky-400/30 text-sky-300 font-semibold shadow-[0_0_16px_rgba(56,189,248,0.18)]"
                        : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)] shrink-0" />
                    )}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="pt-2 grid grid-cols-2 gap-2">
              <a
                href="/cv_ats.pdf"
                download="Humoyun_Ruzimuratov_CV_ATS.pdf"
                onClick={() => {
                  sound.playSuccess();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-mono font-medium cursor-pointer hover:bg-emerald-500/25 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{t.navbar.downloadCv}</span>
              </a>
              <button
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                  onOpenCV();
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-sky-500/20 to-indigo-500/20 border border-sky-400/40 text-sky-200 hover:border-sky-300 text-xs font-mono font-semibold cursor-pointer transition-all"
              >
                <FileText className="w-3.5 h-3.5 text-sky-300" />
                <span>{t.navbar.interactiveCv}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

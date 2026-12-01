"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  Orbit,
  Download,
  Languages,
} from "lucide-react";

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onOpenCV: () => void;
  onOpenEducation?: () => void;
  onOpenAboutMe?: () => void;
  isMuted: boolean;
  onToggleSound: () => void;
  activeColor?: string;
}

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
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const t = getTranslations(language);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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

  const languagesList: Language[] = ["en", "uz", "ru"];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#05070d]/85 backdrop-blur-xl border-b shadow-lg shadow-black/40 py-3"
          : "bg-transparent py-4 sm:py-5"
      }`}
      style={{
        borderBottomColor: scrolled ? `${activeColor}30` : "transparent",
      }}
    >
      {/* Dynamic top ambient light beam matching current celestial body */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-75 transition-all duration-500 pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${activeColor}40 20%, ${activeColor} 50%, ${activeColor}40 80%, transparent 100%)`,
          boxShadow: `0 0 12px ${activeColor}80`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => sound.playClick()}
            onMouseEnter={() => sound.playHover()}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div
              className="w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300 shadow-inner"
              style={{
                backgroundColor: `${activeColor}15`,
                borderColor: `${activeColor}40`,
                boxShadow: `0 0 14px ${activeColor}25`,
              }}
            >
              <Orbit
                className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300"
                style={{ color: activeColor }}
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 font-mono text-sm font-bold tracking-tight text-white">
                <span>HUMOYUN</span>
                <span style={{ color: activeColor }}>/</span>
                <span className="text-slate-400 group-hover:text-slate-200 transition-colors font-medium">
                  VORLUN
                </span>
              </div>
              <div
                className="flex items-center gap-1 text-[10px] font-mono transition-colors duration-300"
                style={{ color: activeColor }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{
                    backgroundColor: activeColor,
                    boxShadow: `0 0 6px ${activeColor}`,
                  }}
                />
                <span>{t.navbar.systemSubtitle}</span>
              </div>
            </div>
          </Link>

          {/* Center Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-1 bg-slate-950/60 border rounded-full px-3 py-1.5 backdrop-blur-md shadow-inner transition-colors duration-300"
            style={{
              borderColor: `${activeColor}25`,
            }}
          >
            {navItems.map((item) => {
              const isActive = item.href ? pathname === item.href : false;
              if (item.onClick) {
                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      sound.playClick();
                      item.onClick?.();
                    }}
                    onMouseEnter={() => sound.playHover()}
                    className="px-3 py-1 text-xs font-mono rounded-full text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-150 cursor-pointer"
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
                    if (item.isCore && pathname === "/") {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  onMouseEnter={() => sound.playHover()}
                  className={`px-3 py-1 text-xs font-mono rounded-full transition-all duration-150 ${
                    isActive
                      ? "border font-semibold shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundColor: `${activeColor}20`,
                          borderColor: `${activeColor}50`,
                          color: activeColor,
                          boxShadow: `0 0 12px ${activeColor}25`,
                        }
                      : undefined
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons & Language Switcher */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Desktop Language Switcher: EN | UZ | RU */}
            <div
              className="flex items-center p-0.5 rounded-xl bg-white/5 border backdrop-blur-md transition-colors duration-300"
              style={{
                borderColor: `${activeColor}25`,
              }}
            >
              {languagesList.map((lang) => {
                const isActive = language === lang;
                return (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    onMouseEnter={() => sound.playHover()}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold uppercase transition-all cursor-pointer ${
                      isActive
                        ? "border shadow-sm"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundColor: `${activeColor}25`,
                            borderColor: `${activeColor}60`,
                            color: activeColor,
                            boxShadow: `0 0 10px ${activeColor}30`,
                          }
                        : undefined
                    }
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
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/4 hover:bg-white/8 border text-xs font-mono text-slate-300 hover:text-white transition-all shadow-sm cursor-pointer"
              style={{
                borderColor: `${activeColor}25`,
              }}
              title="Command Palette (Cmd+K)"
            >
              <Command
                className="w-3.5 h-3.5 transition-colors duration-300"
                style={{ color: activeColor }}
              />
              <span className="hidden sm:inline text-slate-400">Cmd</span>
              <kbd
                className="hidden sm:inline px-1 py-0.2 rounded text-[10px] transition-colors duration-300"
                style={{
                  backgroundColor: `${activeColor}20`,
                  color: activeColor,
                }}
              >
                K
              </kbd>
            </button>

            <button
              onClick={onToggleSound}
              onMouseEnter={() => sound.playHover()}
              className="p-2 rounded-xl bg-white/4 hover:bg-white/8 border text-slate-400 hover:text-white transition-colors cursor-pointer"
              style={{
                borderColor: `${activeColor}25`,
              }}
              title={isMuted ? "Enable Sound Effects" : "Mute Sound Effects"}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-slate-500" />
              ) : (
                <Volume2
                  className="w-4 h-4 transition-colors duration-300"
                  style={{ color: activeColor }}
                />
              )}
            </button>

            {/* Clean Interactive CV Action */}
            <button
              onClick={() => {
                sound.playClick();
                onOpenCV();
              }}
              onMouseEnter={() => sound.playHover()}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-medium transition-all shadow-sm cursor-pointer"
              style={{
                backgroundColor: `${activeColor}15`,
                borderColor: `${activeColor}40`,
                color: activeColor,
                boxShadow: `0 0 12px ${activeColor}20`,
              }}
            >
              <FileText className="w-3.5 h-3.5" style={{ color: activeColor }} />
              <span>{t.navbar.interactiveCv}</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="md:hidden p-2 rounded-xl bg-white/4 border text-slate-300 hover:text-white cursor-pointer transition-colors"
              style={{
                borderColor: `${activeColor}25`,
              }}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-white/10 px-4 pt-3 pb-5 space-y-3 backdrop-blur-xl animate-in slide-in-from-top-2 duration-200">
          {/* Mobile Language Switcher */}
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <Languages className="w-3.5 h-3.5" style={{ color: activeColor }} />
              <span>Language:</span>
            </span>
            <div
              className="flex items-center p-0.5 rounded-xl bg-white/5 border"
              style={{ borderColor: `${activeColor}25` }}
            >
              {languagesList.map((lang) => {
                const isActive = language === lang;
                return (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
                      isActive
                        ? "border shadow-sm"
                        : "text-slate-400 hover:text-white"
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundColor: `${activeColor}25`,
                            borderColor: `${activeColor}50`,
                            color: activeColor,
                          }
                        : undefined
                    }
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>

          {navItems.map((item) => {
            const isActive = item.href ? pathname === item.href : false;
            if (item.onClick) {
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    sound.playClick();
                    setMobileMenuOpen(false);
                    item.onClick?.();
                  }}
                  className="w-full text-left block px-3.5 py-2 rounded-xl text-sm font-mono text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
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
                  if (item.isCore && pathname === "/") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className={`block px-3.5 py-2 rounded-xl text-sm font-mono transition-colors ${
                  isActive
                    ? "font-bold border"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
                style={
                  isActive
                    ? {
                        backgroundColor: `${activeColor}20`,
                        borderColor: `${activeColor}40`,
                        color: activeColor,
                      }
                    : undefined
                }
              >
                {item.label}
              </Link>
            );
          })}

          <div className="pt-2 grid grid-cols-2 gap-2">
            <a
              href="/cv_ats.pdf"
              download="Humoyun_Ruzimuratov_CV_ATS.pdf"
              onClick={() => {
                sound.playSuccess();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-medium cursor-pointer"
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
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-mono font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: `${activeColor}20`,
                borderColor: `${activeColor}40`,
                color: activeColor,
              }}
            >
              <FileText className="w-3.5 h-3.5" style={{ color: activeColor }} />
              <span>{t.navbar.interactiveCv}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

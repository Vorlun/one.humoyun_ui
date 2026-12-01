"use client";

import React from "react";
import { sound } from "@/ui/lib/sound";
import { ArrowUp } from "lucide-react";
import BrandLogo from "../common/BrandLogo";
import { useTelemetry } from "@/ui/hooks/useTelemetry";
import { useLanguage } from "@/providers/LanguageProvider";
import { getTranslations } from "@/ui/data/translations";

interface FooterProps {
  activeColor?: string;
}

export default function Footer({ activeColor = "#38bdf8" }: FooterProps) {
  const { telemetry } = useTelemetry();
  const { language } = useLanguage();
  const t = getTranslations(language);

  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const statusLabel = telemetry?.systemStatus || "NOMINAL";
  const uptimeLabel = telemetry?.uptime || "99.98%";

  return (
    <footer
      className="relative bg-[#05070B] border-t py-12 font-mono text-xs text-slate-400 transition-colors duration-300"
      style={{
        borderTopColor: `${activeColor}25`,
      }}
    >
      {/* Dynamic top ambient light beam */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-60 transition-all duration-500 pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${activeColor}40 25%, ${activeColor} 50%, ${activeColor}40 75%, transparent 100%)`,
        }}
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 border-b border-white/10 items-center">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300 font-semibold">{t.footer.allSystems} ({statusLabel})</span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-emerald-400">{uptimeLabel} {t.footer.prodUptime}</span>
          </div>

          <div className="flex items-center justify-start md:justify-center gap-4 text-[11px] text-slate-500">
            <span>UZ-TAS: 4ms</span>
            <span>&bull;</span>
            <span>EU-FRA: 42ms</span>
            <span>&bull;</span>
            <span>US-EAST: 88ms</span>
          </div>

          <div className="flex justify-start md:justify-end">
            <button
              onClick={scrollToTop}
              onMouseEnter={() => sound.playHover()}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/3 hover:bg-white/8 border text-slate-300 hover:text-white transition-all cursor-pointer"
              style={{ borderColor: `${activeColor}25` }}
            >
              <span>{t.footer.returnToTop}</span>
              <ArrowUp className="w-3.5 h-3.5 transition-colors duration-300" style={{ color: activeColor }} />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <BrandLogo size={34} variant="mark" accentColor={activeColor} className="rounded-xl" />
            <span className="text-slate-200 font-bold">HUMOYUN RUZIMURATOV (VORLUN)</span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-slate-500">
              AI-Powered Fullstack Developer & Software Engineer
            </span>
          </div>

          <div className="text-[11px] text-slate-500">
            Next.js 16 + NestJS Modular Architecture &bull; Tashkent, Uzbekistan
          </div>

          <div className="text-slate-500 text-[11px]">
            &copy; 2026 Humoyun Ruzimuratov. {t.footer.allRightsReserved}
          </div>
        </div>
      </div>
    </footer>
  );
}

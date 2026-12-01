"use client";

import React from "react";
import { sound } from "@/ui/lib/sound";
import {
  X,
  ArrowRight,
  Mail,
  Phone,
  Send,
  Calendar,
  MapPin,
} from "lucide-react";
import { GithubIcon, TelegramIcon } from "../common/BrandIcons";

interface SunTelemetryCardProps {
  onClose: () => void;
  onExploreMercury: () => void;
  onReturnToCore: () => void;
  onContactUplink: () => void;
}

// Calculate dynamic age from birth date (14.02.2006)
function calculateAge(birthDateString: string = "2006-02-14"): number {
  const birth = new Date(birthDateString);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

export default function SunTelemetryCard({
  onClose,
  onExploreMercury,
}: SunTelemetryCardProps) {
  const age = calculateAge("2006-02-14");

  return (
    <div className="max-w-xl lg:max-w-2xl w-full pointer-events-auto my-auto animate-in fade-in duration-300 select-none">
      <div className="relative rounded-3xl bg-slate-950/70 backdrop-blur-2xl border border-amber-500/25 hover:border-amber-500/40 p-6 sm:p-8 shadow-2xl shadow-black/80 overflow-hidden transition-all duration-300">
        {/* Subtle glowing solar flare top accent line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-amber-500 via-orange-400 to-amber-300/70 shadow-[0_0_16px_rgba(245,158,11,0.7)]" />

        {/* Ambient subtle warm flare glow */}
        <div className="absolute -top-24 -left-24 w-56 h-56 bg-amber-500/12 rounded-full blur-3xl pointer-events-none" />

        {/* 1. Header Bar */}
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_#f59e0b]" />
            <span className="font-semibold tracking-wider">SUN {"//"} CORE IDENTITY</span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-xl">
              01 / 09
            </span>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              onMouseEnter={() => sound.playHover()}
              className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Close"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 2. Hero Identity */}
        <div className="mb-3 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sans leading-tight">
            Humoyun Ruzimuratov{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-200 text-2xl sm:text-4xl font-semibold">
              (Vorlun)
            </span>
          </h2>
          <div className="text-sm sm:text-base font-mono font-medium text-amber-300/90 mt-1 tracking-wide">
            AI-Powered Software Engineer
          </div>
        </div>

        {/* 3. Bio Statement */}
        <p className="text-sm sm:text-base text-slate-200/95 font-sans leading-relaxed mb-4 relative z-10">
          Specializing in high-throughput distributed systems, scalable architectures, and production-grade intelligent workflows.
        </p>

        {/* 4. Single-Line Metadata Ribbon */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-mono text-slate-300 mb-3.5 py-2.5 px-4 rounded-2xl bg-white/4 border border-white/8 relative z-10">
          <span className="inline-flex items-center gap-2 text-amber-300 font-semibold">
            <Calendar className="w-4 h-4 text-amber-400" />
            <span>{age} y.o.</span>
          </span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="inline-flex items-center gap-2 text-slate-300">
            <MapPin className="w-4 h-4 text-cyan-400" />
            <span>Samarkand &rarr; Tashkent</span>
          </span>
          <span className="inline-flex items-center gap-2 text-emerald-400 font-medium ml-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            <span>Available</span>
          </span>
        </div>

        {/* 5. Social Uplink Icons + Forward Action */}
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between pt-3.5 border-t border-white/10 relative z-10 gap-3">
          {/* 5 Sleek Glass Icon Buttons (Scaled to w-12 h-12) */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Email */}
            <a
              href="mailto:one.humoyun@gmail.com"
              onMouseEnter={() => sound.playHover()}
              className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-amber-500/20 border border-white/10 hover:border-amber-400/50 text-slate-300 hover:text-amber-300 flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95"
              title="Email: one.humoyun@gmail.com"
            >
              <Mail className="w-5 h-5" />
            </a>

            {/* Telegram Personal */}
            <a
              href="https://t.me/humoyun_one"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sound.playHover()}
              className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/50 text-slate-300 hover:text-sky-300 flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95"
              title="Telegram DM: @humoyun_one"
            >
              <TelegramIcon className="w-5 h-5" />
            </a>

            {/* Telegram Channel */}
            <a
              href="https://t.me/vorlun"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sound.playHover()}
              className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/50 text-slate-300 hover:text-sky-300 flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95"
              title="Channel: @vorlun"
            >
              <Send className="w-5 h-5" />
            </a>

            {/* Phone */}
            <a
              href="tel:+998771147407"
              onMouseEnter={() => sound.playHover()}
              className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-400/50 text-slate-300 hover:text-emerald-300 flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95"
              title="Phone: +998 77 114 74 07"
            >
              <Phone className="w-5 h-5" />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Vorlun"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sound.playHover()}
              className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-400/50 text-slate-300 hover:text-purple-300 flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95"
              title="GitHub: github.com/Vorlun"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
          </div>

          {/* Primary Action: Explore Mercury */}
          <button
            onClick={() => {
              sound.playClick();
              onExploreMercury();
            }}
            onMouseEnter={() => sound.playHover()}
            className="h-12 px-6 rounded-2xl bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-mono text-sm font-bold tracking-wide transition-all shadow-lg shadow-amber-500/25 flex items-center gap-2 cursor-pointer hover:scale-103 active:scale-97 shrink-0"
            title="Explore Mercury"
          >
            <span>Merkuriy</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>
        </div>
      </div>
    </div>
  );
}

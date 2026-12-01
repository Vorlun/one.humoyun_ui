"use client";

import React, { useState } from "react";
import {
  X,
  User,
  Mail,
  Phone,
  Send,
  MapPin,
  Download,
  Copy,
  Check,
  ArrowRight,
} from "lucide-react";
import { GithubIcon } from "../common/BrandIcons";
import BrandLogo from "../common/BrandLogo";
import { PORTFOLIO_DATA } from "@/ui/data/portfolioData";
import { sound } from "@/ui/lib/sound";

interface AboutMeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCV?: () => void;
}

export default function AboutMeModal({ isOpen, onClose, onOpenCV }: AboutMeModalProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const profile = PORTFOLIO_DATA.profile;

  if (!isOpen) return null;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    sound.playSuccess();
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#080B12] border border-cyan-500/30 shadow-2xl p-6 sm:p-9 space-y-7 scrollbar-thin scrollbar-thumb-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-start justify-between pb-4 border-b border-white/10">
          <div className="flex items-start gap-4">
            <BrandLogo size={62} variant="dark" className="rounded-2xl hidden sm:inline-flex mt-0.5" />
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-2">
                <User className="w-3.5 h-3.5" />
                <span>MUHANDISLIK PROFILI &amp; SHAXSIY MA&apos;LUMOTLAR</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-sans tracking-tight">
                Humoyun <span className="text-cyan-400">(Vorlun)</span>
              </h2>
              <div className="text-xs sm:text-sm font-mono text-slate-400 mt-1 flex items-center gap-2">
                <span className="text-slate-200 font-semibold">{profile.headline}</span>
                <span>&bull;</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" /> {profile.location}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Yopish"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Bio Summary */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white/2 border border-white/10 space-y-3">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold">
            Qisqa Ma&apos;lumot (Summary)
          </div>
          <p className="text-sm text-slate-200 leading-relaxed font-sans">
            Yuqori yuklamali va keng ko&apos;lamli server arxitekturalari, zamonaviy reaktiv frontend ekotizimlari hamda sun&apos;iy intellekt (LLM &amp; Autonomous Agents) konveyerlarini yaratishga ixtisoslashgan Senior Fullstack &amp; AI Systems muhandisi. Har bir tizimni xavfsizlik (RBAC), toza arxitektura (FSD / Clean Architecture) va yuqori unumdorlik standartlarida qurishga intilaman.
          </p>
        </div>

        {/* Key Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {profile.stats.map((s, i) => (
            <div
              key={i}
              className="p-3.5 rounded-2xl bg-white/2 border border-white/5 text-center space-y-1"
            >
              <div className="text-lg sm:text-xl font-bold font-mono text-cyan-400">{s.value}</div>
              <div className="text-[11px] font-mono text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Direct Contacts Grid */}
        <div className="space-y-3">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
            To&apos;g&apos;ridan-to&apos;g&apos;ri Aloqa Kanallari (Direct Contacts):
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            {/* Telegram */}
            <a
              href={profile.telegram}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-white/2 hover:bg-white/6 border border-white/10 hover:border-blue-500/40 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                  <Send className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Telegram</div>
                  <div className="font-bold text-white group-hover:text-blue-300">
                    {profile.telegramUsername}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
            </a>

            {/* Email with copy */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/2 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Email</div>
                  <div className="font-bold text-white truncate max-w-37.5 sm:max-w-45">
                    {profile.email}
                  </div>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(profile.email, "email")}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                title="Emailni nusxalash"
              >
                {copiedKey === "email" ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Phone */}
            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-white/2 hover:bg-white/6 border border-white/10 hover:border-emerald-500/40 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Telefon</div>
                  <div className="font-bold text-white group-hover:text-emerald-300">
                    {profile.phone}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
            </a>

            {/* GitHub */}
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-white/2 hover:bg-white/6 border border-white/10 hover:border-purple-500/40 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
                  <GithubIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">GitHub</div>
                  <div className="font-bold text-white group-hover:text-purple-300">
                    {profile.github.replace("https://", "")}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </a>
          </div>
        </div>

        {/* Resume Download Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href={profile.cvAtsUrl}
              download
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white font-mono text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>ATS CV (PDF)</span>
            </a>
            <a
              href={profile.cvFsUrl}
              download
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white font-mono text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-purple-400" />
              <span>Full Visual CV (PDF)</span>
            </a>
          </div>

          <button
            onClick={() => {
              onClose();
              onOpenCV?.();
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-950/40"
          >
            <span>Interaktiv CV&apos;ni Ko&apos;rish</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { PORTFOLIO_DATA } from "@/ui/data/portfolioData";
import { sound } from "@/ui/lib/sound";
import confetti from "canvas-confetti";
import {
  X,
  Printer,
  Copy,
  Check,
  Mail,
  Send,
  Download,
  FileDown,
  Phone,
  Award,
  Briefcase,
  GraduationCap,
  ExternalLink,
  Code2,
} from "lucide-react";
import { GithubIcon } from "../common/BrandIcons";
import BrandLogo from "../common/BrandLogo";
import { useLanguage } from "@/providers/LanguageProvider";
import { getTranslations } from "@/ui/data/translations";

interface InteractiveCVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InteractiveCVModal({
  isOpen,
  onClose,
}: InteractiveCVModalProps) {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const profile = PORTFOLIO_DATA.profile;
  const { language } = useLanguage();
  const t = getTranslations(language);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    sound.playSuccess();
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const handlePrint = () => {
    sound.playSuccess();
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#06B6D4", "#A855F7", "#10B981"],
      });
    } catch {
      // Fallback
    }
    setTimeout(() => {
      window.print();
    }, 400);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#090D15] border border-cyan-500/30 rounded-3xl shadow-2xl shadow-cyan-950/50 z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#05070B] border-b border-white/10 print:hidden shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-slate-300 font-semibold">
              {t.cvModal.badge}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Download ATS CV Button */}
            <a
              href={profile.cvAtsUrl}
              download="Humoyun_Ruzimuratov_CV_ATS.pdf"
              onClick={() => sound.playSuccess()}
              onMouseEnter={() => sound.playHover()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 font-mono text-xs font-bold transition-all shadow-sm cursor-pointer"
              title="Download ATS-Optimized Clean PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.cvModal.downloadAts}</span>
            </a>

            {/* Download Visual Fullstack CV Button */}
            <a
              href={profile.cvFsUrl}
              download="Humoyun_Ruzimuratov_CV_Fullstack.pdf"
              onClick={() => sound.playSuccess()}
              onMouseEnter={() => sound.playHover()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-300 font-mono text-xs font-bold transition-all shadow-sm cursor-pointer"
              title="Download Visual FullStack PDF"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{t.cvModal.downloadVisual}</span>
            </a>

            <button
              onClick={handlePrint}
              onMouseEnter={() => sound.playHover()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 font-mono text-xs font-bold transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.cvModal.print}</span>
            </button>

            <button
              onClick={onClose}
              onMouseEnter={() => sound.playHover()}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CV Scrollable Content */}
        <div
          id="cv-content"
          className="overflow-y-auto p-6 sm:p-10 font-sans text-slate-200 print:p-0 print:overflow-visible print:bg-white print:text-black"
        >
          {/* Header & Personal Info */}
          <div className="border-b border-white/15 pb-6 mb-8 print:border-black/20">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <BrandLogo size={60} variant="dark" className="rounded-2xl print:hidden mt-0.5" />
                <BrandLogo size={60} variant="light" className="rounded-2xl hidden print:inline-flex mt-0.5" />
                <div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans print:text-black">
                    {profile.fullName}
                  </h1>
                <p className="text-base sm:text-lg font-mono text-cyan-300 font-semibold mt-1 print:text-blue-700">
                  {profile.headline}
                </p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 font-mono print:text-gray-600">
                  {profile.location} &bull; {profile.statusBadge}
                </p>
                </div>
              </div>

              {/* Contact Links */}
              <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-1.5 font-mono text-xs">
                <a
                  href={`tel:${profile.phone}`}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 print:border-none print:p-0"
                >
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{profile.phone}</span>
                </a>

                <button
                  onClick={() => copyText(profile.email, "email")}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 print:border-none print:p-0 cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{profile.email}</span>
                  {copiedItem === "email" ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3 text-slate-500" />
                  )}
                </button>

                <a
                  href={profile.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 print:border-none print:p-0"
                >
                  <Send className="w-3.5 h-3.5 text-blue-400" />
                  <span>{profile.telegramUsername}</span>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 print:border-none print:p-0"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-purple-400" />
                  <span>github.com/Vorlun</span>
                </a>
              </div>
            </div>

            {/* Bio */}
            <p className="text-sm text-slate-300 leading-relaxed mt-4 font-sans print:text-gray-700 bg-white/[0.02] p-3.5 rounded-xl border border-white/5">
              {profile.bio}
            </p>
          </div>

          {/* Technical Skills Section */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3 border-b border-white/10 pb-1 print:border-black/20">
              <Code2 className="w-4 h-4 text-cyan-400 print:text-blue-700" />
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-cyan-400 print:text-blue-700">
                Texnik Ko&apos;nikmalar (Technical Skills)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 print:border-black/10">
                <div className="font-bold text-white mb-1 print:text-black flex items-center justify-between">
                  <span>Backend & Arxitektura</span>
                  <span className="text-[10px] text-cyan-400">Core Stack</span>
                </div>
                <div className="text-slate-400 leading-relaxed print:text-gray-700">
                  Node.js, NestJS, Express.js, RESTful APIs, GraphQL, WebSocket, Microservices arxitekturasi.
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 print:border-black/10">
                <div className="font-bold text-white mb-1 print:text-black flex items-center justify-between">
                  <span>Frontend Dasturlash</span>
                  <span className="text-[10px] text-sky-400">Modern UI</span>
                </div>
                <div className="text-slate-400 leading-relaxed print:text-gray-700">
                  React.js, Next.js (App Router, SSR), Vue.js, Tailwind CSS, Vite, HTML5, Responsive UI.
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 print:border-black/10">
                <div className="font-bold text-white mb-1 print:text-black flex items-center justify-between">
                  <span>Ma&apos;lumotlar Bazasi & ORM</span>
                  <span className="text-[10px] text-emerald-400">Storage</span>
                </div>
                <div className="text-slate-400 leading-relaxed print:text-gray-700">
                  PostgreSQL, Prisma ORM, MongoDB, Mongoose, MySQL, TypeORM, Sequelize, Redis caching.
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 print:border-black/10">
                <div className="font-bold text-white mb-1 print:text-black flex items-center justify-between">
                  <span>AI Integratsiya & Machine Learning</span>
                  <span className="text-[10px] text-purple-400">AI Systems</span>
                </div>
                <div className="text-slate-400 leading-relaxed print:text-gray-700">
                  OpenAI API, Prompt Engineering, LLM integratsiyasi, Machine Learning asoslari, Whisper AI.
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 print:border-black/10">
                <div className="font-bold text-white mb-1 print:text-black flex items-center justify-between">
                  <span>Dasturlash Tillari</span>
                  <span className="text-[10px] text-amber-400">Languages</span>
                </div>
                <div className="text-slate-400 leading-relaxed print:text-gray-700">
                  TypeScript, JavaScript (ES6+), Python, C, C++ (750+ Algoritmlar).
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 print:border-black/10">
                <div className="font-bold text-white mb-1 print:text-black flex items-center justify-between">
                  <span>DevOps, Tools & Tillar</span>
                  <span className="text-[10px] text-rose-400">Tools & Comm</span>
                </div>
                <div className="text-slate-400 leading-relaxed print:text-gray-700">
                  Docker, Linux (Ubuntu), Git, GitHub, RabbitMQ, Swagger, Postman, JWT Auth, RBAC, CI/CD Basics, AWS.<br />
                  <span className="text-slate-300 font-semibold">Tillar:</span> O&apos;zbek tili (Ona tili), Rus tili (B1), Ingliz tili (A2/Texnik).
                </div>
              </div>
            </div>
          </div>

          {/* Work Experience Section */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-1 print:border-black/20">
              <Briefcase className="w-4 h-4 text-emerald-400 print:text-blue-700" />
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-emerald-400 print:text-blue-700">
                Ish Tajribasi (Work Experience)
              </h2>
            </div>

            <div className="space-y-4">
              {PORTFOLIO_DATA.timeline
                .filter((item) => item.type === "career")
                .map((exp) => (
                  <div
                    key={exp.id}
                    className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 print:border-black/10 space-y-2"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-white font-sans print:text-black">
                          {exp.organization}
                        </span>
                        <span className="text-xs font-mono text-emerald-400 print:text-green-700">
                          &bull; {exp.role}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-slate-400 print:text-gray-600">
                        {exp.year} &bull; {exp.location}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 font-sans print:text-gray-700">
                      {exp.description}
                    </p>

                    <div className="space-y-1 text-xs text-slate-300 print:text-gray-800">
                      {exp.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-400 font-bold">&bull;</span>
                          <span className="text-[11px] leading-relaxed">{h}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-slate-400 print:border print:border-gray-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Honors & Awards Section */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3 border-b border-white/10 pb-1 print:border-black/20">
              <Award className="w-4 h-4 text-amber-400 print:text-amber-600" />
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-amber-400 print:text-amber-600">
                Yutuqlar (Honors & Awards)
              </h2>
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/[0.04] border border-amber-500/20 print:border-black/10 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold text-amber-300 print:text-amber-700">
                    1-o&apos;rin sohibi (1st Place Winner)
                  </span>
                  <span className="text-xs font-mono text-slate-300">
                    &bull; TATU Universitet Kubogi — Sun&apos;iy Intellekt bo&apos;yicha 1-o&apos;rin (TUIT AI Cup)
                  </span>
                </div>
                <span className="text-xs font-mono text-amber-400/80 font-bold">2025</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-sans print:text-gray-700">
                TATU (Toshkent Axborot Texnologiyalari Universiteti) ichida o&apos;tkazilgan Sun&apos;iy Intellekt bo&apos;yicha Universitet kubogida 1-o&apos;rin g&apos;olibi. Amaliy AI modellari va intellektual tizimlar uchun taqdirlangan.
              </p>
            </div>
          </div>

          {/* Key Projects Section */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-1 print:border-black/20">
              <ExternalLink className="w-4 h-4 text-cyan-400 print:text-blue-700" />
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-cyan-400 print:text-blue-700">
                Asosiy Loyihalar (Key Projects)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PORTFOLIO_DATA.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 print:border-black/10 flex flex-col justify-between space-y-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-bold text-white font-sans print:text-black">
                          {proj.title}
                        </span>
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-cyan-400 hover:text-cyan-300 print:hidden"
                            title="Open Live Demo"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-white/5">
                        {proj.category}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-300 leading-relaxed font-sans print:text-gray-700">
                      {proj.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex flex-wrap gap-1">
                    {proj.tags.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="px-1.5 py-0.5 rounded bg-white/5 text-[9px] font-mono text-slate-400 print:border print:border-gray-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Academic Credentials */}
          <div>
            <div className="flex items-center gap-2 mb-3 border-b border-white/10 pb-1 print:border-black/20">
              <GraduationCap className="w-4 h-4 text-cyan-400 print:text-blue-700" />
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-cyan-400 print:text-blue-700">
                Ta&apos;lim va Sertifikatlar (Education & Certifications)
              </h2>
            </div>

            <div className="space-y-3 text-xs font-sans">
              {PORTFOLIO_DATA.timeline
                .filter((item) => item.type === "education")
                .map((edu) => (
                  <div
                    key={edu.id}
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 print:border-none print:p-0"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-white print:text-black">
                        {edu.organization}
                      </span>
                      <span className="font-mono text-slate-400 print:text-gray-600">
                        {edu.year}
                      </span>
                    </div>
                    <div className="font-mono text-cyan-300 print:text-blue-700 mb-1">
                      {edu.role}
                    </div>
                    <p className="text-slate-400 print:text-gray-700 text-[11px]">
                      {edu.description}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

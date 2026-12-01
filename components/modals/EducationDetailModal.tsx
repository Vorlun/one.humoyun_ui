"use client";

import React from "react";
import {
  X,
  GraduationCap,
  Award,
  Code2,
  Brain,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { sound } from "@/ui/lib/sound";

interface EducationDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EducationDetailModal({
  isOpen,
  onClose,
}: EducationDetailModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#080B12] border border-cyan-500/30 shadow-2xl p-6 sm:p-10 space-y-8 scrollbar-thin scrollbar-thumb-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between pb-4 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-2">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>AKADEMIK &amp; INTENSIV TA&apos;LIM BOSQICHLARI</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-sans tracking-tight">
              Ta&apos;lim &amp; Muhandislik Dasturlari
            </h2>
            <p className="text-xs sm:text-sm font-mono text-slate-400 mt-1">
              TATU (Toshkent Axborot Texnologiyalari Universiteti) va Najot Ta&apos;lim markazidagi tayyorgarlik
            </p>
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

        {/* SECTION 1: TATU */}
        <div className="p-6 sm:p-7 rounded-3xl bg-linear-to-br from-cyan-950/30 to-blue-950/20 border border-cyan-500/20 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider font-semibold">
                <Brain className="w-4 h-4" />
                <span>Oliy Akademik Ta&apos;lim</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Toshkent Axborot Texnologiyalari Universiteti (TATU / TUIT)
              </h3>
              <div className="text-sm font-mono text-cyan-300 mt-0.5">
                Bakalavr: Sun&apos;iy Intellekt Muhandisligi &amp; Kompyuter Fanlari
              </div>
            </div>

            <div className="flex sm:flex-col sm:items-end gap-2 text-xs font-mono text-slate-400">
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-bold">
                2023 – 2027
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" /> Toshkent, O&apos;zbekiston
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
            TATUda sun&apos;iy intellekt arxitekturasi, diskret matematika, taqsimlangan tizimlar va ilg&apos;or algoritmik hisoblashlar bo&apos;yicha chuqur fundamental bilimlar olmoqdaman. Nazariy asoslar mustahkamligi bilan birga murakkab amaliy muammolarni tizimli yechishga urg&apos;u berilgan.
          </p>

          {/* TATU Trophy Highlight */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 shrink-0 mt-0.5">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-amber-300 font-sans">
                TATU Universitet Kubogi — 1-o&apos;rin G&apos;olibi (Sun&apos;iy Intellekt)
              </div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Universitet doirasida o&apos;tkazilgan Sun&apos;iy Intellekt va innovatsion dasturiy ta&apos;minot bo&apos;yicha chempionatda ishlab chiqilgan AI tizimi va algoritmlari uchun birinchi o&apos;rin sohibi deb topilgan.
              </p>
            </div>
          </div>

          {/* TATU Key Pillars */}
          <div>
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2.5">
              Asosiy o&apos;rganilgan fanlar va yo&apos;nalishlar:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-200">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/3 border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Algoritmlar, Ma&apos;lumotlar Tuzilmalari &amp; Big-O tahlili</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/3 border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Mashinali O&apos;rganish (ML) va Neyron Tarmoqlar</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/3 border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Diskret Matematika, Ehtimollar Nazariyasi &amp; Matritsalar</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/3 border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Operatsion Tizimlar, Xotira va Kompyuter Arxitekturasi</span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: NAJOT TA'LIM */}
        <div className="p-6 sm:p-7 rounded-3xl bg-linear-to-br from-purple-950/30 to-slate-900/40 border border-purple-500/20 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-purple-400 text-xs font-mono uppercase tracking-wider font-semibold">
                <Code2 className="w-4 h-4" />
                <span>Intensiv Dasturlash Butkemplari</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Najot Ta&apos;lim Zamonaviy Kasblar Markazi
              </h3>
              <div className="text-sm font-mono text-purple-300 mt-0.5">
                FullStack &amp; Algoritmik Foundation Dasturlari
              </div>
            </div>

            <div className="text-xs font-mono text-slate-400 sm:text-right">
              <span className="flex items-center gap-1 sm:justify-end">
                <MapPin className="w-3.5 h-3.5 text-slate-500" /> Toshkent, O&apos;zbekiston
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* FullStack Course */}
            <div className="p-5 rounded-2xl bg-[#090D15]/80 border border-purple-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
                  2025 – 2026
                </span>
                <span className="text-[10px] font-mono text-emerald-400">Tamomlangan</span>
              </div>
              <h4 className="font-bold text-white text-base">
                Bootcamp FullStack: Node.js &amp; React.js
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Zamonaviy veb-ilovalarni noldan to&apos;liq production holatigacha ishlab chiqish. Microservice arxitekturalari, autentifikatsiya, RBAC himoyasi, Docker va ma&apos;lumotlar bazalarini boshqarish.
              </p>
              <div className="pt-2 flex flex-wrap gap-1.5">
                {["Node.js", "Express", "NestJS", "React.js", "Next.js", "PostgreSQL", "Prisma", "Docker"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/5 text-purple-300 border border-white/10"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Foundation Course */}
            <div className="p-5 rounded-2xl bg-[#090D15]/80 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/10 text-slate-300 font-bold border border-white/10">
                  2024 – 2025
                </span>
                <span className="text-[10px] font-mono text-emerald-400">Tamomlangan</span>
              </div>
              <h4 className="font-bold text-white text-base">
                Bootcamp Foundation: C/C++, Python &amp; Algoritmlar
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Dasturlashning chuqur poydevori: xotira bilan ishlash (pointers, dynamic memory), murakkab ma&apos;lumotlar tuzilmalari va musobaqaviy masalalarni optimal usulda hal qilish.
              </p>
              <div className="pt-2 flex flex-wrap gap-1.5">
                {["C", "C++", "Python", "Algorithms", "Data Structures", "Problem Solving"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/5 text-slate-300 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-end pt-4 border-t border-white/10">
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            Yopish (Tushunarli)
          </button>
        </div>
      </div>
    </div>
  );
}

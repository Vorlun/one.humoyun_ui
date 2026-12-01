"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/ui/data/portfolioData";
import { sound } from "@/ui/lib/sound";
import {
  GraduationCap,
  Briefcase,
  Trophy,
  Award,
  CheckCircle2,
  MapPin,
} from "lucide-react";

export default function TimelineSection() {
  const [filter, setFilter] = useState<"all" | "career" | "education" | "award" | "competitive">("all");

  const filteredTimeline =
    filter === "all"
      ? PORTFOLIO_DATA.timeline
      : PORTFOLIO_DATA.timeline.filter((m) => m.type === filter);

  return (
    <section id="timeline" className="relative py-24 bg-[#07090E]/80 border-t border-white/5 overflow-hidden">
      {/* Animated ambient backdrop */}
      <div className="absolute inset-0 bg-grid-cyber opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-125 h-100 bg-emerald-500/10 blur-[150px] pointer-events-none rounded-full animate-pulse-glow will-change-transform" />
      <div className="absolute bottom-10 right-10 w-140 h-90 bg-cyan-500/10 blur-[140px] pointer-events-none rounded-full animate-float will-change-transform" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono mb-4">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>ACADEMIC FOUNDATION & CAREER MILESTONES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans">
              Engineering Credentials & Timeline
            </h2>
            <p className="text-slate-400 font-sans text-sm sm:text-base mt-2 max-w-2xl">
              From academic mastery in Artificial Intelligence at TUIT and competitive algorithm training to architecting enterprise SaaS platforms.
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-x-auto self-start md:self-auto">
            {[
              { id: "all", label: "All Credentials" },
              { id: "career", label: "Career & Experience" },
              { id: "education", label: "Education & Certs" },
              { id: "award", label: "Honors & Awards" },
              { id: "competitive", label: "Competitive Algorithms" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setFilter(tab.id as typeof filter);
                  sound.playClick();
                }}
                onMouseEnter={() => sound.playHover()}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative border-l border-white/10 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {filteredTimeline.map((item) => {
            const isCareer = item.type === "career";
            const isEducation = item.type === "education";
            const isAward = item.type === "award";
            const isCompetitive = item.type === "competitive";

            return (
              <div key={item.id} className="relative group">
                <div
                  className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-7 h-7 rounded-xl flex items-center justify-center border backdrop-blur-md transition-all duration-200 group-hover:scale-110 ${
                    isCareer
                      ? "bg-cyan-950/80 border-cyan-500/50 text-cyan-400"
                      : isEducation
                      ? "bg-purple-950/80 border-purple-500/50 text-purple-400"
                      : isAward
                      ? "bg-amber-950/80 border-amber-500/50 text-amber-400"
                      : "bg-emerald-950/80 border-emerald-500/50 text-emerald-400"
                  }`}
                >
                  {isCareer && <Briefcase className="w-3.5 h-3.5" />}
                  {isEducation && <GraduationCap className="w-3.5 h-3.5" />}
                  {isAward && <Award className="w-3.5 h-3.5" />}
                  {isCompetitive && <Trophy className="w-3.5 h-3.5" />}
                </div>

                <div className="p-6 sm:p-7 rounded-3xl bg-[#090D15]/80 border border-white/10 hover:border-white/20 backdrop-blur-xl transition-all duration-200 hover:shadow-2xl">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-white/5 text-cyan-300 border border-white/10">
                          {item.year}
                        </span>
                        <span className="text-xs font-mono text-slate-500">
                          {item.period}
                        </span>
                        <span className="text-slate-700">&bull;</span>
                        <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-500" />
                          <span>{item.location}</span>
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white font-sans">
                        {item.role}
                      </h3>
                    </div>

                    <div className="text-sm font-mono text-emerald-400 font-semibold self-start sm:self-auto">
                      {item.organization}
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-4 font-sans">
                    {item.description}
                  </p>

                  <div className="space-y-2 mb-5">
                    {item.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-normal">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-white/[0.03] text-slate-400 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

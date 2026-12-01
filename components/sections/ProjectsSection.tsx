"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/ui/data/portfolioData";
import ProjectCard from "../cards/ProjectCard";
import { Layers } from "lucide-react";
import { sound } from "@/ui/lib/sound";

export default function ProjectsSection() {
  const [filter, setFilter] = useState<string>("All");

  const categories = [
    "All",
    "AI & Automation",
    "Enterprise Systems",
    "Web & Security",
    "Web & Frontend",
    "Backend & APIs",
  ];

  const filteredProjects =
    filter === "All"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 bg-[#07090E]/80 border-t border-white/5 overflow-hidden">
      {/* Dynamic lightweight ambient backgrounds */}
      <div className="absolute inset-0 bg-grid-cyber opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-150 h-95 bg-cyan-500/10 blur-[130px] pointer-events-none rounded-full animate-pulse-glow will-change-transform" />
      <div className="absolute bottom-10 right-10 w-125 h-88 bg-purple-500/10 blur-[140px] pointer-events-none rounded-full animate-float will-change-transform" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-4">
              <Layers className="w-3.5 h-3.5" />
              <span>PRODUCTION SYSTEMS & CASE STUDIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans">
              Architectural Case Studies
            </h2>
            <p className="text-slate-400 font-sans text-sm sm:text-base mt-2 max-w-2xl">
              Real-world systems engineered for high concurrency, zero cross-tenant data leakage, and sub-second AI inference pipelines.
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-x-auto self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat);
                  sound.playClick();
                }}
                onMouseEnter={() => sound.playHover()}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
                  filter === cat
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

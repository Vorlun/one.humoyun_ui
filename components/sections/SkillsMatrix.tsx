"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA, type SkillItem } from "@/ui/data/portfolioData";
import { sound } from "@/ui/lib/sound";
import {
  Terminal,
  Cpu,
  Copy,
  Check,
  Play,
  Zap,
} from "lucide-react";

export default function SkillsMatrix() {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(PORTFOLIO_DATA.skills[0]);
  const categories = ["All", "Backend", "Frontend", "AI & Systems", "DevOps & Tools", "Languages"] as const;
  type SkillCategory = (typeof categories)[number];

  const [activeCategory, setActiveCategory] = useState<SkillCategory>("All");
  const [copiedTerminal, setCopiedTerminal] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  const filteredSkills =
    activeCategory === "All"
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((s) => s.category === activeCategory);

  const handleSelectSkill = (skill: SkillItem) => {
    sound.playClick();
    setSelectedSkill(skill);
  };

  const handleCopyTerminal = () => {
    const text = `$ ${selectedSkill.terminalSnippet.command}\n${selectedSkill.terminalSnippet.output.join("\n")}\nMetrics: ${selectedSkill.terminalSnippet.metrics}`;
    navigator.clipboard.writeText(text);
    setCopiedTerminal(true);
    sound.playSuccess();
    setTimeout(() => setCopiedTerminal(false), 2000);
  };

  const handleRerun = () => {
    setIsSimulating(true);
    sound.playClick();
    setTimeout(() => {
      setIsSimulating(false);
      sound.playSuccess();
    }, 400);
  };

  return (
    <section id="skills" className="relative py-24 bg-[#07090E]/80 border-t border-white/5 overflow-hidden">
      {/* Animated ambient backdrop */}
      <div className="absolute inset-0 bg-dots-cyber opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-150 h-125 bg-purple-500/10 blur-[150px] pointer-events-none rounded-full animate-pulse-glow will-change-transform" />
      <div className="absolute bottom-10 left-10 w-120 h-90 bg-emerald-500/10 blur-[140px] pointer-events-none rounded-full animate-float will-change-transform" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono mb-4">
              <Cpu className="w-3.5 h-3.5" />
              <span>ENGINEERING MATRIX & RUNTIME TELEMETRY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans">
              Systems Architecture Matrix
            </h2>
            <p className="text-slate-400 font-sans text-sm sm:text-base mt-2 max-w-2xl">
              Select any core technology to inspect production telemetry, real-world deployment patterns, and low-level benchmark diagnostics.
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-x-auto self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  sound.playClick();
                }}
                onMouseEnter={() => sound.playHover()}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-purple-500/20 text-purple-300 border border-purple-500/40 font-semibold"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[640px] overflow-y-auto pr-1">
            {filteredSkills.map((skill) => {
              const isSelected = selectedSkill.name === skill.name;
              return (
                <div
                  key={skill.name}
                  onClick={() => handleSelectSkill(skill)}
                  onMouseEnter={() => sound.playHover()}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative group ${
                    isSelected
                      ? "bg-purple-950/40 border-purple-400/80 shadow-lg shadow-purple-950/40"
                      : "bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold font-mono text-white group-hover:text-cyan-300 transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-slate-400 border border-white/5">
                      {skill.experience}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-3 line-clamp-2">
                    {skill.summary}
                  </p>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-slate-500">
                      <span>Proficiency</span>
                      <span className="text-purple-300 font-semibold">{skill.proficiency}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full transition-all duration-500"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                  </div>

                  {isSelected && (
                    <div className="absolute top-2 right-2 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5 sticky top-24">
            <div className="rounded-3xl bg-[#05070B] border border-cyan-500/40 shadow-2xl shadow-cyan-950/30 overflow-hidden font-mono">
              <div className="flex items-center justify-between px-4 py-3 bg-[#090D15] border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                  <span className="ml-2 text-xs text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                    <span>inspector.sh — {selectedSkill.name}</span>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleRerun}
                    title="Re-execute diagnostic"
                    className="p-1 rounded text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <Play className="w-3 h-3 text-cyan-400" />
                  </button>
                  <button
                    onClick={handleCopyTerminal}
                    title="Copy output"
                    className="p-1 rounded text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {copiedTerminal ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-4 text-xs">
                <div className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold select-none">
                    vorlun@production:~$
                  </span>
                  <span className="text-cyan-300 font-semibold break-all">
                    {selectedSkill.terminalSnippet.command}
                  </span>
                </div>

                <div className="space-y-1.5 pl-3 border-l border-white/10 text-slate-300">
                  {isSimulating ? (
                    <div className="text-cyan-400 animate-pulse flex items-center gap-2 py-4">
                      <Zap className="w-4 h-4 animate-spin" />
                      <span>Streaming real-time execution telemetry...</span>
                    </div>
                  ) : (
                    selectedSkill.terminalSnippet.output.map((line, lIdx) => (
                      <div key={lIdx} className="leading-relaxed">
                        <span className="text-slate-500 select-none mr-2 font-mono text-[10px]">
                          [{String(lIdx + 1).padStart(2, "0")}]
                        </span>
                        <span
                          className={
                            line.includes("100%") || line.includes("Zero") || line.includes("0 errors")
                              ? "text-emerald-300 font-semibold"
                              : line.includes("WARN")
                              ? "text-yellow-300"
                              : "text-slate-300"
                          }
                        >
                          {line}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Verified Metric:</span>
                  <span className="text-cyan-300 font-bold">
                    {selectedSkill.terminalSnippet.metrics}
                  </span>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Interactive node online</span>
                  </span>
                  <span className="text-slate-400">PID: 41829</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

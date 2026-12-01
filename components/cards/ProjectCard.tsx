"use client";

import React, { useState, useRef } from "react";
import type { Project } from "@/types/portfolio.types";
import { sound } from "@/ui/lib/sound";
import {
  ExternalLink,
  Layers,
  Database,
  Zap,
  Activity,
  CheckCircle2,
  Copy,
  Check,
  Terminal,
  Play,
} from "lucide-react";
import { GithubIcon } from "@/ui/components/common/BrandIcons";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [activeTab, setActiveTab] = useState<"architecture" | "decisions" | "metrics" | "code">("architecture");
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const rafTiltRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const tiltX = -((y - centerY) / centerY) * 4;
    const tiltY = ((x - centerX) / centerX) * 4;

    if (rafTiltRef.current) cancelAnimationFrame(rafTiltRef.current);
    rafTiltRef.current = requestAnimationFrame(() => {
      if (card) {
        card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafTiltRef.current) cancelAnimationFrame(rafTiltRef.current);
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
  };

  const handleCopyCode = () => {
    if (project.codeHighlight) {
      navigator.clipboard.writeText(project.codeHighlight.snippet);
      setCopiedCode(true);
      sound.playSuccess();
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const runPipelineSimulation = () => {
    if (isSimulating || !project.pipelineSteps) return;
    setIsSimulating(true);
    sound.playClick();
    let step = 0;
    setActiveStep(0);
    const interval = setInterval(() => {
      step++;
      if (project.pipelineSteps && step < project.pipelineSteps.length) {
        setActiveStep(step);
        sound.playHover();
      } else {
        clearInterval(interval);
        setIsSimulating(false);
        sound.playSuccess();
      }
    }, 650);
  };

  return (
    <div
      id={`project-${project.id}`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
        transition: "transform 0.15s ease-out",
      }}
      className="relative rounded-3xl bg-[#090D15]/90 border border-white/10 hover:border-cyan-500/40 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl transition-all duration-300 group overflow-hidden"
    >
      <div
        className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`}
      />

      <div
        className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-20 transition-opacity group-hover:opacity-35"
        style={{ backgroundColor: project.accentColor }}
      />

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-white/5 border border-white/10 text-cyan-300">
              {project.category}
            </span>
            <span className="text-xs font-mono text-slate-500">
              Case Study #{index + 1}
            </span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Production Live</span>
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-sans">
            {project.title}
            <span className="text-sm sm:text-base font-normal font-mono text-slate-400 ml-3">
              [{project.subtitle}]
            </span>
          </h3>

          <p className="text-sm font-mono text-cyan-400/90 mt-1">
            {project.tagline}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-xs font-mono text-slate-300 hover:text-white transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Source</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 hover:border-cyan-400 text-xs font-mono text-cyan-300 font-semibold transition-all shadow-lg shadow-cyan-950/20"
            >
              <span>Live System</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.03] text-slate-300 border border-white/5"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-6 overflow-x-auto">
        <button
          onClick={() => {
            setActiveTab("architecture");
            sound.playClick();
          }}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "architecture"
              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold"
              : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Interactive Architecture</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("decisions");
            sound.playClick();
          }}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "decisions"
              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold"
              : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Architectural Decisions</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("metrics");
            sound.playClick();
          }}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "metrics"
              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold"
              : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>Production Metrics</span>
        </button>

        {project.codeHighlight && (
          <button
            onClick={() => {
              setActiveTab("code");
              sound.playClick();
            }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "code"
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Implementation Code</span>
          </button>
        )}
      </div>

      {activeTab === "architecture" && (
        <div className="space-y-4">
          {project.pipelineSteps && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Asynchronous Processing Pipeline
                </span>
                <button
                  onClick={runPipelineSimulation}
                  disabled={isSimulating}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-xs font-mono text-cyan-300 transition-all cursor-pointer disabled:opacity-50"
                >
                  <Play className={`w-3 h-3 ${isSimulating ? "animate-spin" : ""}`} />
                  <span>{isSimulating ? "Simulating Stream..." : "Run Pipeline Simulation"}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5">
                {project.pipelineSteps.map((step, sIdx) => {
                  const isActive = activeStep === sIdx;
                  const isDone = activeStep > sIdx;
                  return (
                    <div
                      key={step.title}
                      onClick={() => {
                        setActiveStep(sIdx);
                        sound.playClick();
                      }}
                      className={`p-3 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? "bg-cyan-950/60 border-cyan-400 shadow-lg shadow-cyan-950/50"
                          : isDone
                          ? "bg-slate-900/80 border-cyan-500/30 text-slate-300"
                          : "bg-white/[0.02] border-white/5 text-slate-400 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-mono text-slate-500">
                          0{sIdx + 1}
                        </span>
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        ) : isActive ? (
                          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                        ) : null}
                      </div>
                      <div className="text-xs font-bold text-white mb-1 font-sans">
                        {step.title}
                      </div>
                      <div className="text-[10px] font-mono text-cyan-400 mb-1">
                        {step.tech}
                      </div>
                      <div className="text-[11px] text-slate-400 leading-snug line-clamp-2">
                        {step.desc}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {project.schemaHighlights && (
            <div>
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
                Relational Multi-Tenant Partitioning Schema
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.schemaHighlights.map((sh) => (
                  <div
                    key={sh.table}
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-purple-500/40 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Database className="w-3.5 h-3.5 text-purple-400" />
                      <span className="text-xs font-bold font-mono text-purple-200">
                        {sh.table}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mb-2">{sh.role}</p>
                    <div className="text-[11px] font-mono text-slate-400 bg-black/40 px-2 py-1 rounded border border-white/5">
                      Index: <span className="text-emerald-400">{sh.indexStrategy}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "decisions" && (
        <div className="space-y-3">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
            Engineering Rationale & Trade-offs
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {project.architecturalDecisions.map((decision, dIdx) => (
              <div
                key={dIdx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-colors"
              >
                <div className="p-1 rounded bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {decision}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "metrics" && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between"
            >
              <div className="text-2xl sm:text-3xl font-bold font-mono text-white mb-1">
                {metric.value}
              </div>
              <div className="text-xs font-semibold text-cyan-300 font-mono mb-2">
                {metric.label}
              </div>
              <div className="text-[11px] text-slate-400 leading-tight">
                {metric.detail}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "code" && project.codeHighlight && (
        <div className="relative rounded-2xl bg-[#05070B] border border-white/10 p-4 font-mono text-xs overflow-x-auto">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-slate-400">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              <span className="ml-2 text-slate-300">{project.codeHighlight.filename}</span>
            </span>
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {copiedCode ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[11px] text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="text-[11px]">Copy Snippet</span>
                </>
              )}
            </button>
          </div>
          <pre className="text-slate-300 leading-relaxed overflow-x-auto font-mono text-xs">
            <code>{project.codeHighlight.snippet}</code>
          </pre>
        </div>
      )}
    </div>
  );
}

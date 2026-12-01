"use client";

import React, { useEffect, useState, useRef } from "react";
import { sound } from "@/ui/lib/sound";
import { PORTFOLIO_DATA } from "@/ui/data/portfolioData";
import { useLanguage } from "@/providers/LanguageProvider";
import { getTranslations } from "@/ui/data/translations";
import {
  Search,
  Command,
  FileText,
  Layers,
  Cpu,
  GraduationCap,
  Mail,
  Volume2,
  VolumeX,
  ExternalLink,
  Copy,
  Check,
  Code2,
  X,
  ArrowRight,
  Download,
} from "lucide-react";

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Navigation" | "Projects" | "Actions" | "Contacts";
  icon: React.ReactNode;
  action: () => void;
  shortcut?: string;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCV: () => void;
  isMuted: boolean;
  onToggleSound: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onOpenCV,
  isMuted,
  onToggleSound,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const t = getTranslations(language);

  const scrollToSection = (id: string) => {
    sound.playClick();
    onClose();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    sound.playSuccess();
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const items: CommandItem[] = [
    {
      id: "nav-hero",
      title: "Hero & 3D Neural Canvas",
      subtitle: "Overview, telemetry & core positioning",
      category: "Navigation",
      icon: <Cpu className="w-4 h-4 text-cyan-400" />,
      action: () => scrollToSection("hero"),
    },
    {
      id: "nav-projects",
      title: "Projects & Production Systems",
      subtitle: "HujjatPlus, Nyver ERP, Speech-to-Work case studies",
      category: "Navigation",
      icon: <Layers className="w-4 h-4 text-purple-400" />,
      action: () => scrollToSection("projects"),
    },
    {
      id: "nav-skills",
      title: "Skills & Architecture Matrix",
      subtitle: "Backend, Frontend, and AI interactive terminal inspection",
      category: "Navigation",
      icon: <Code2 className="w-4 h-4 text-emerald-400" />,
      action: () => scrollToSection("skills"),
    },
    {
      id: "nav-timeline",
      title: "Timeline & Academic Credentials",
      subtitle: "TUIT AI specialization, ICPC, and engineering journey",
      category: "Navigation",
      icon: <GraduationCap className="w-4 h-4 text-amber-400" />,
      action: () => scrollToSection("timeline"),
    },
    {
      id: "nav-contact",
      title: "Get in Touch / Contact Terminal",
      subtitle: "Direct communications & consulting inquiries",
      category: "Navigation",
      icon: <Mail className="w-4 h-4 text-blue-400" />,
      action: () => scrollToSection("contact"),
    },
    {
      id: "proj-hujjatplus",
      title: "Case Study: HujjatPlus",
      subtitle: "AI document parsing & OCR pipeline (hujjatplus.uz)",
      category: "Projects",
      icon: <Layers className="w-4 h-4 text-cyan-400" />,
      action: () => scrollToSection("project-hujjatplus"),
    },
    {
      id: "proj-nyver",
      title: "Case Study: Nyver ERP",
      subtitle: "Multi-tenant academic ERP & RBAC architecture",
      category: "Projects",
      icon: <Layers className="w-4 h-4 text-purple-400" />,
      action: () => scrollToSection("project-nyver-erp"),
    },
    {
      id: "proj-speech",
      title: "Case Study: Speech-to-Work",
      subtitle: "Low-latency voice stream engine & action dispatcher",
      category: "Projects",
      icon: <Layers className="w-4 h-4 text-emerald-400" />,
      action: () => scrollToSection("project-speech-to-work"),
    },
    {
      id: "act-cv",
      title: "View & Export Interactive CV",
      subtitle: "Printable, fully formatted executive engineering resume",
      category: "Actions",
      icon: <FileText className="w-4 h-4 text-cyan-300" />,
      shortcut: "CV",
      action: () => {
        sound.playSuccess();
        onClose();
        onOpenCV();
      },
    },
    {
      id: "act-download-cv-ats",
      title: "Download CV (ATS Format)",
      subtitle: "Machine-readable standard resume PDF (cv_ats.pdf)",
      category: "Actions",
      icon: <Download className="w-4 h-4 text-emerald-400" />,
      action: () => {
        sound.playSuccess();
        const a = document.createElement("a");
        a.href = PORTFOLIO_DATA.profile.cvAtsUrl;
        a.download = "Humoyun_Ruzimuratov_CV_ATS.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        onClose();
      },
    },
    {
      id: "act-download-cv-fs",
      title: "Download CV (Fullstack Visual Format)",
      subtitle: "Full visual CV with project diagrams (cv-fs.pdf)",
      category: "Actions",
      icon: <Download className="w-4 h-4 text-teal-400" />,
      action: () => {
        sound.playSuccess();
        const a = document.createElement("a");
        a.href = PORTFOLIO_DATA.profile.cvFsUrl;
        a.download = "Humoyun_Ruzimuratov_CV_FS.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        onClose();
      },
    },
    {
      id: "act-sound",
      title: isMuted ? "Enable Sound Effects" : "Mute Sound Effects",
      subtitle: "Procedural Web Audio synthesizer clicks & cues",
      category: "Actions",
      icon: isMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />,
      action: () => {
        onToggleSound();
      },
    },
    {
      id: "copy-email",
      title: "Copy Email Address",
      subtitle: PORTFOLIO_DATA.profile.email,
      category: "Contacts",
      icon: copiedItem === "email" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />,
      action: () => copyToClipboard(PORTFOLIO_DATA.profile.email, "email"),
    },
    {
      id: "copy-tg",
      title: "Open Telegram",
      subtitle: `${PORTFOLIO_DATA.profile.telegramUsername} (${PORTFOLIO_DATA.profile.telegram})`,
      category: "Contacts",
      icon: <ExternalLink className="w-4 h-4 text-blue-400" />,
      action: () => {
        sound.playClick();
        window.open(PORTFOLIO_DATA.profile.telegram, "_blank");
      },
    },
    {
      id: "copy-github",
      title: "Open GitHub Profile",
      subtitle: PORTFOLIO_DATA.profile.github.replace("https://", ""),
      category: "Contacts",
      icon: <ExternalLink className="w-4 h-4 text-purple-400" />,
      action: () => {
        sound.playClick();
        window.open(PORTFOLIO_DATA.profile.github, "_blank");
      },
    },
  ];

  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      sound.playCommandPalette();
      const timer = setTimeout(() => {
        setQuery("");
        setSelectedIndex(0);
        inputRef.current?.focus();
      }, 10);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        sound.playHover();
        setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        sound.playHover();
        setSelectedIndex((prev) => (prev - 1 + (filteredItems.length || 1)) % (filteredItems.length || 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-200"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-[#0B0F17] border border-cyan-500/30 rounded-2xl shadow-2xl shadow-cyan-950/40 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 gap-3 bg-white/[0.02]">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder={t.commandPalette.placeholder}
            className="w-full bg-transparent text-sm sm:text-base text-slate-100 placeholder-slate-500 outline-none font-mono"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          ref={listRef}
          className="max-h-[380px] overflow-y-auto p-2 divide-y divide-white/5 font-sans"
        >
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm font-mono">
              {t.commandPalette.noResults} {query ? `("${query}")` : ""}
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => item.action()}
                  onMouseEnter={() => {
                    setSelectedIndex(index);
                    sound.playHover();
                  }}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-all duration-100 ${
                    isSelected
                      ? "bg-gradient-to-r from-cyan-500/20 via-purple-500/15 to-transparent border border-cyan-500/30 text-white"
                      : "text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        isSelected ? "bg-cyan-500/20" : "bg-slate-800/80"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-sm font-medium flex items-center gap-2">
                        <span>{item.title}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-slate-400 font-mono">
                          {item.category}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 font-mono">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.shortcut && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/10 text-cyan-300 border border-white/10">
                        {item.shortcut}
                      </span>
                    )}
                    <ArrowRight
                      className={`w-4 h-4 transition-transform ${
                        isSelected
                          ? "opacity-100 translate-x-1 text-cyan-400"
                          : "opacity-0"
                      }`}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-slate-950/80 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300">↑</kbd>
              <kbd className="ml-1 px-1.5 py-0.5 rounded bg-white/10 text-slate-300">↓</kbd> navigate
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300">↵</kbd> select
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300">ESC</kbd> close
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-cyan-400">
            <Command className="w-3.5 h-3.5" />
            <span>Vorlun CLI v2.4</span>
          </div>
        </div>
      </div>
    </div>
  );
}

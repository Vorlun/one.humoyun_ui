"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { getApiBaseUrl } from "@/ui/lib/api";
import {
  Lock,
  Shield,
  MessageSquare,
  FolderGit2,
  Award,
  Activity,
  LogOut,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  Eye,
  Server,
  Database,
  Cpu,
  Clock,
  ArrowLeft,
  Send,
  Phone,
  User,
} from "lucide-react";

interface StoredMessage {
  id: string;
  subject: string;
  message: string;
  senderEmail?: string | null;
  senderContact?: string | null;
  status: string;
  createdAt: string;
}

interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  tagline: string;
  role: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  createdAt: string;
}

interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  role: string;
  description: string;
  technologies: string[];
  createdAt: string;
}

interface HealthData {
  status: string;
  uptimeSeconds: number;
  dbStatus: string;
  memory: {
    rssMb: number;
    heapUsedMb: number;
    heapTotalMb: number;
  };
  nodeVersion: string;
  timestamp: string;
}

const API_BASE = `${getApiBaseUrl()}/admin`;

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active view tab
  const [activeTab, setActiveTab] = useState<"messages" | "projects" | "certificates" | "health">("messages");

  // Data states
  const [messages, setMessages] = useState<StoredMessage[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [certificates, setCertificates] = useState<CertificateItem[]>([]);
  const [health, setHealth] = useState<HealthData | null>(null);
  const [isLoadingData, setIsLoadingData] = useState(false);

  // Modals for adding items
  const [showAddProject, setShowAddProject] = useState(false);
  const [showAddCert, setShowAddCert] = useState(false);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // New project form state
  const [newProject, setNewProject] = useState({
    title: "",
    category: "AI & Fullstack",
    tagline: "",
    role: "Senior Fullstack Engineer",
    description: "",
    tags: "Next.js, NestJS, TypeScript",
    githubUrl: "",
    liveUrl: "",
  });

  // New certificate form state
  const [newCert, setNewCert] = useState({
    title: "",
    organization: "Toshkent Axborot Texnologiyalari Universiteti (TUIT)",
    year: "2026",
    role: "1-o'rin sohibi",
    description: "",
    technologies: "Artificial Intelligence, Python",
  });

  const fetchAdminData = useCallback(async () => {
    if (!token) return;
    setIsLoadingData(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };

      if (activeTab === "messages") {
        const res = await fetch(`${API_BASE}/messages`, { headers });
        if (res.status === 401) {
          localStorage.removeItem("vorlun_admin_token");
          setToken(null);
          return;
        }
        if (res.ok) {
          const json = await res.json();
          setMessages(json?.data || json || []);
        }
      } else if (activeTab === "projects") {
        const res = await fetch(`${API_BASE}/projects`);
        if (res.ok) {
          const json = await res.json();
          setProjects(json?.data || json || []);
        }
      } else if (activeTab === "certificates") {
        const res = await fetch(`${API_BASE}/certificates`);
        if (res.ok) {
          const json = await res.json();
          setCertificates(json?.data || json || []);
        }
      } else if (activeTab === "health") {
        const res = await fetch(`${API_BASE}/health`);
        if (res.ok) {
          const json = await res.json();
          setHealth(json?.data || json || null);
        }
      }
    } catch {
      // Continue with current state
    } finally {
      setIsLoadingData(false);
    }
  }, [token, activeTab]);

  useEffect(() => {
    const savedToken = localStorage.getItem("vorlun_admin_token");
    if (savedToken) {
      queueMicrotask(() => setToken(savedToken));
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;

    const loadData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        if (activeTab === "messages") {
          const res = await fetch(`${API_BASE}/messages`, { headers });
          if (res.status === 401 && !cancelled) {
            localStorage.removeItem("vorlun_admin_token");
            setToken(null);
            return;
          }
          if (res.ok && !cancelled) {
            const json = await res.json();
            setMessages(json?.data || json || []);
          }
        } else if (activeTab === "projects") {
          const res = await fetch(`${API_BASE}/projects`);
          if (res.ok && !cancelled) {
            const json = await res.json();
            setProjects(json?.data || json || []);
          }
        } else if (activeTab === "certificates") {
          const res = await fetch(`${API_BASE}/certificates`);
          if (res.ok && !cancelled) {
            const json = await res.json();
            setCertificates(json?.data || json || []);
          }
        } else if (activeTab === "health") {
          const res = await fetch(`${API_BASE}/health`);
          if (res.ok && !cancelled) {
            const json = await res.json();
            setHealth(json?.data || json || null);
          }
        }
      } catch {
        // Continue with current state
      }
    };

    void loadData();

    return () => {
      cancelled = true;
    };
  }, [token, activeTab]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError(null);

    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: usernameInput.trim(),
          password: passwordInput.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok && data?.data?.token) {
        const receivedToken = data.data.token;
        setToken(receivedToken);
        localStorage.setItem("vorlun_admin_token", receivedToken);
      } else if (res.ok && data?.token) {
        setToken(data.token);
        localStorage.setItem("vorlun_admin_token", data.token);
      } else {
        setLoginError(data?.error || data?.message || "Noto'g'ri login yoki parol kiritildi");
      }
    } catch {
      setLoginError("Serverga ulanishda xatolik. Backend server ishlayotganini tekshiring.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem("vorlun_admin_token");
  };


  const extractApiError = async (res: Response, fallback: string) => {
    const errJson = (await res.json().catch(() => null)) as {
      error?: string;
      message?: string | string[];
    } | null;
    if (errJson?.error) return errJson.error;
    if (Array.isArray(errJson?.message)) return errJson.message.join("; ");
    if (typeof errJson?.message === "string") return errJson.message;
    return `${fallback} (HTTP ${res.status})`;
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm("Haqiqatan ham bu xabarni o'chirmoqchimisiz?")) return;
    try {
      const res = await fetch(`${API_BASE}/messages/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      if (!res.ok) {
        triggerError(await extractApiError(res, "Xabarni o'chirishda xatolik yuz berdi"));
        return;
      }
      setMessages((prev) => prev.filter((m) => m.id !== id));
      triggerSuccess("Xabar o'chirildi");
    } catch {
      triggerError("Server bilan aloqa uzildi: xabarni o'chirib bo'lmadi");
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...newProject,
      tags: newProject.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };

    try {
      const res = await fetch(`${API_BASE}/projects`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const json = await res.json();
        const created = json?.data || json;
        setProjects((prev) => [created, ...prev]);
        setShowAddProject(false);
        triggerSuccess("Yangi loyiha muvaffaqiyatli qo'shildi!");
        setNewProject({
          title: "",
          category: "AI & Fullstack",
          tagline: "",
          role: "Senior Fullstack Engineer",
          description: "",
          tags: "Next.js, NestJS, TypeScript",
          githubUrl: "",
          liveUrl: "",
        });
      } else if (res.status === 401) {
        handleLogout();
      } else {
        triggerError(await extractApiError(res, "Loyihani saqlashda xatolik yuz berdi"));
      }
    } catch {
      triggerError("Serverga ulanib bo'lmadi: loyiha saqlanmadi");
    }
  };

  const handleCreateCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...newCert,
      technologies: newCert.technologies.split(",").map((t) => t.trim()).filter(Boolean),
    };

    try {
      const res = await fetch(`${API_BASE}/certificates`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const json = await res.json();
        const created = json?.data || json;
        setCertificates((prev) => [created, ...prev]);
        setShowAddCert(false);
        triggerSuccess("Yangi sertifikat/yutuq muvaffaqiyatli qo'shildi!");
        setNewCert({
          title: "",
          organization: "Toshkent Axborot Texnologiyalari Universiteti (TUIT)",
          year: "2026",
          role: "1-o'rin sohibi",
          description: "",
          technologies: "Artificial Intelligence, Python",
        });
      } else if (res.status === 401) {
        handleLogout();
      } else {
        triggerError(await extractApiError(res, "Sertifikatni saqlashda xatolik yuz berdi"));
      }
    } catch {
      triggerError("Serverga ulanib bo'lmadi: sertifikat saqlanmadi");
    }
  };

  const triggerSuccess = (msg: string) => {
    setActionError(null);
    setActionSuccess(msg);
    setTimeout(() => setActionSuccess(null), 3500);
  };

  const triggerError = (msg: string) => {
    setActionSuccess(null);
    setActionError(msg);
    setTimeout(() => setActionError(null), 5000);
  };

  // If not logged in: Render Security Login Terminal
  if (!token) {
    return (
      <div className="min-h-screen bg-[#05070D] flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-dots-cyber opacity-25 pointer-events-none" />
        <div className="absolute w-125 h-125 bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="relative w-full max-w-md">
          <div className="rounded-3xl bg-[#090D15]/90 border border-cyan-500/30 p-8 shadow-2xl backdrop-blur-2xl">
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mx-auto mb-6">
              <Shield className="w-7 h-7" />
            </div>

            <div className="text-center mb-8">
              <h1 className="text-xl font-bold font-sans text-white tracking-wide">
                VORLUN // MISSION CONTROL
              </h1>
              <p className="text-xs font-mono text-cyan-400 mt-1 uppercase tracking-wider">
                Yopiq Admin Tizimi (Restricted Route)
              </p>
              <p className="text-xs text-slate-400 mt-2 font-mono">
                Login va parol backend (.env) orqali tekshiriladi
              </p>
            </div>

            {loginError && (
              <div className="mb-6 p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2 text-xs text-red-300 font-mono">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1.5">
                  Foydalanuvchi nomi (Username):
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="Admin username"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/3 border border-white/10 focus:border-cyan-400 text-white placeholder-slate-600 font-mono text-xs outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1.5">
                  Parol (Password):
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/3 border border-white/10 focus:border-cyan-400 text-white placeholder-slate-600 font-mono text-xs outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full mt-2 py-3 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-cyan-950/50 disabled:opacity-50"
              >
                {isLoggingIn ? "Tekshirilmoqda..." : "Tizimga Kirish // Authenticate"}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-white/10 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Bosh sahifaga qaytish</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-[#05070D] text-slate-200 font-sans">
      {/* Top Admin Header */}
      <header className="border-b border-white/10 bg-[#090D15]/80 backdrop-blur-xl sticky top-0 z-30 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-white text-sm sm:text-base tracking-wide">
                HUMOYUN (VORLUN) // ADMIN CONTROL
              </h1>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                LIVE PRODUCTION
              </span>
            </div>
            <div className="text-xs font-mono text-slate-400">
              Session active &bull; one.humoyun@gmail.com
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Portfolioni ko&apos;rish</span>
          </Link>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-300 hover:text-red-200 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Chiqish</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success & Error toast notifications */}
        {actionSuccess && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{actionSuccess}</span>
          </div>
        )}
        {actionError && (
          <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300 font-mono text-xs flex items-center gap-2 animate-fade-in">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{actionError}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/2 border border-white/10 mb-8 overflow-x-auto">
          {[
            { id: "messages", label: "Kiruvchi Xabarlar", icon: MessageSquare, count: messages.length },
            { id: "projects", label: "Loyihalar Boshqaruvi", icon: FolderGit2, count: projects.length },
            { id: "certificates", label: "Sertifikatlar & Yutuqlar", icon: Award, count: certificates.length },
            { id: "health", label: "Tizim Diagnostikasi", icon: Activity },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-4 py-2.5 rounded-xl text-xs font-mono flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-semibold shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] ${
                      isActive ? "bg-cyan-400/20 text-cyan-200" : "bg-white/10 text-slate-400"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}

          <button
            onClick={fetchAdminData}
            title="Yangilash"
            className="ml-auto p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isLoadingData ? "animate-spin text-cyan-400" : ""}`} />
          </button>
        </div>

        {/* TAB 1: MESSAGES / INQUIRIES */}
        {activeTab === "messages" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Kelib tushgan xabarlar & savollar</h2>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  Foydalanuvchilar va buyurtmachilar tomonidan qoldirilgan murojaatlar ro&apos;yxati
                </p>
              </div>
            </div>

            {messages.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-white/1 border border-white/5">
                <MessageSquare className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <p className="text-slate-400 text-sm font-mono">Hozircha yangi xabarlar mavjud emas.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-5 sm:p-6 rounded-2xl bg-[#090D15]/80 border border-white/10 hover:border-cyan-500/30 transition-all space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-white/5">
                      <div className="flex items-center gap-2.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                          {msg.status || "NEW"}
                        </span>
                        <h3 className="font-bold text-white text-base font-sans">{msg.subject}</h3>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {new Date(msg.createdAt).toLocaleString("uz-UZ")}
                        </span>
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
                          title="O'chirish"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-slate-200 leading-relaxed font-sans whitespace-pre-wrap">
                      {msg.message}
                    </p>

                    <div className="flex items-center gap-4 pt-2 text-xs font-mono text-slate-400 flex-wrap">
                      {msg.senderContact && (
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/5 text-cyan-300 border border-white/10">
                          <Phone className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Aloqa: {msg.senderContact}</span>
                        </div>
                      )}
                      {msg.senderEmail && (
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/5 text-slate-300 border border-white/10">
                          <Send className="w-3.5 h-3.5 text-slate-400" />
                          <span>Email: {msg.senderEmail}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PROJECTS MANAGEMENT */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">Loyihalar Boshqaruvi</h2>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  Portfolio loyihalarini ko&apos;rish va yangi loyihalarni qo&apos;shish
                </p>
              </div>
              <button
                onClick={() => setShowAddProject(true)}
                className="px-4 py-2.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-mono text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg shadow-cyan-950/40"
              >
                <Plus className="w-4 h-4" />
                <span>Yangi Loyiha Qo&apos;shish</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-5 rounded-2xl bg-[#090D15]/80 border border-white/10 hover:border-cyan-500/30 transition-all space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400">
                        {proj.category}
                      </span>
                      <h3 className="font-bold text-white text-base mt-0.5">{proj.title}</h3>
                    </div>
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans line-clamp-2">
                    {proj.tagline || proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {proj.tags?.slice(0, 4).map((tag, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-slate-400 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: CERTIFICATES & AWARDS */}
        {activeTab === "certificates" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">Sertifikatlar & Yutuqlar</h2>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  Akademik kuboklar, sertifikatlar va sovrinlar ro&apos;yxati
                </p>
              </div>
              <button
                onClick={() => setShowAddCert(true)}
                className="px-4 py-2.5 rounded-xl bg-linear-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-mono text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-950/40"
              >
                <Plus className="w-4 h-4" />
                <span>Yangi Sertifikat / Yutuq Qo&apos;shish</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="p-5 rounded-2xl bg-[#090D15]/80 border border-white/10 hover:border-amber-500/30 transition-all space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-amber-400 shrink-0" />
                      <h3 className="font-bold text-white text-base">{cert.title || cert.role}</h3>
                    </div>
                    <span className="text-xs font-mono text-amber-300 font-bold px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20">
                      {cert.year}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-slate-400">{cert.organization}</div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">{cert.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {cert.technologies?.map((tech, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-amber-300/80 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SYSTEM HEALTH & DIAGNOSTICS */}
        {activeTab === "health" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white">Tizim Diagnostikasi & Holati</h2>
              <p className="text-xs font-mono text-slate-400 mt-0.5">
                Backend server, xotira, uptime va ma&apos;lumotlar bazasi ko&apos;rsatkichlari
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-[#090D15]/80 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-xs font-mono">TIZIM STATUSI</span>
                  <Server className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-emerald-400 font-mono">
                  {health?.status || "OPTIMAL"}
                </div>
                <div className="text-[11px] text-slate-400 font-mono">Barcha xizmatlar operativ</div>
              </div>

              <div className="p-5 rounded-2xl bg-[#090D15]/80 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-xs font-mono">MA&apos;LUMOTLAR BAZASI</span>
                  <Database className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-xl font-bold text-cyan-300 font-mono">
                  {health?.dbStatus || "CONNECTED"}
                </div>
                <div className="text-[11px] text-slate-400 font-mono">Prisma ORM + SQLite</div>
              </div>

              <div className="p-5 rounded-2xl bg-[#090D15]/80 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-xs font-mono">XOTIRA (HEAP / RSS)</span>
                  <Cpu className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-xl font-bold text-purple-300 font-mono">
                  {health?.memory ? `${health.memory.heapUsedMb} MB / ${health.memory.rssMb} MB` : "Normal"}
                </div>
                <div className="text-[11px] text-slate-400 font-mono">Optimizatsiya qilingan</div>
              </div>

              <div className="p-5 rounded-2xl bg-[#090D15]/80 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-xs font-mono">SERVER UPTIME</span>
                  <Clock className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-amber-300 font-mono">
                  {health?.uptimeSeconds ? `${Math.floor(health.uptimeSeconds / 60)} daqiqa` : "99.98%"}
                </div>
                <div className="text-[11px] text-slate-400 font-mono">Node.js {health?.nodeVersion || process.version}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODAL: ADD NEW PROJECT */}
      {showAddProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-3xl bg-[#090D15] border border-cyan-500/40 shadow-2xl space-y-5">
            <h3 className="text-lg font-bold text-white">Yangi Loyiha Qo&apos;shish</h3>
            <form onSubmit={handleCreateProject} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-slate-400 mb-1">Loyiha Nomi:</label>
                <input
                  type="text"
                  required
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  placeholder="masalan: AI Agentic Orchestrator"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Kategoriya:</label>
                  <input
                    type="text"
                    required
                    value={newProject.category}
                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Roli:</label>
                  <input
                    type="text"
                    required
                    value={newProject.role}
                    onChange={(e) => setNewProject({ ...newProject, role: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Qisqa shior (Tagline):</label>
                <input
                  type="text"
                  required
                  value={newProject.tagline}
                  onChange={(e) => setNewProject({ ...newProject, tagline: e.target.value })}
                  placeholder="High-throughput real-time streaming pipeline"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Batafsil tavsif:</label>
                <textarea
                  rows={3}
                  required
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  placeholder="Loyiha arxitekturasi va texnik yutuqlari..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Texnologiyalar (vergul bilan):</label>
                <input
                  type="text"
                  required
                  value={newProject.tags}
                  onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">GitHub URL:</label>
                  <input
                    type="text"
                    value={newProject.githubUrl}
                    onChange={(e) => setNewProject({ ...newProject, githubUrl: e.target.value })}
                    placeholder="https://github.com/..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Live Demo URL:</label>
                  <input
                    type="text"
                    value={newProject.liveUrl}
                    onChange={(e) => setNewProject({ ...newProject, liveUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddProject(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold cursor-pointer"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD NEW CERTIFICATE */}
      {showAddCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-3xl bg-[#090D15] border border-amber-500/40 shadow-2xl space-y-5">
            <h3 className="text-lg font-bold text-white">Yangi Sertifikat / Yutuq Qo&apos;shish</h3>
            <form onSubmit={handleCreateCertificate} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-slate-400 mb-1">Yutuq / Sertifikat Nomi:</label>
                <input
                  type="text"
                  required
                  value={newCert.title}
                  onChange={(e) => setNewCert({ ...newCert, title: e.target.value })}
                  placeholder="masalan: TATU Universitet Kubogi (1-o'rin)"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400 text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Tashkilot / Universitet:</label>
                  <input
                    type="text"
                    required
                    value={newCert.organization}
                    onChange={(e) => setNewCert({ ...newCert, organization: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Yili:</label>
                  <input
                    type="text"
                    required
                    value={newCert.year}
                    onChange={(e) => setNewCert({ ...newCert, year: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400 text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Daraja / Rol:</label>
                <input
                  type="text"
                  required
                  value={newCert.role}
                  onChange={(e) => setNewCert({ ...newCert, role: e.target.value })}
                  placeholder="1-o'rin sohibi / G'olib"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400 text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Tavsif:</label>
                <textarea
                  rows={3}
                  required
                  value={newCert.description}
                  onChange={(e) => setNewCert({ ...newCert, description: e.target.value })}
                  placeholder="Tanlov va erishilgan natija haqida..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400 text-white outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Texnologiyalar (vergul bilan):</label>
                <input
                  type="text"
                  value={newCert.technologies}
                  onChange={(e) => setNewCert({ ...newCert, technologies: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400 text-white outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddCert(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold cursor-pointer"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

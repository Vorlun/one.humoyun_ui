"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/ui/data/portfolioData";
import { sound } from "@/ui/lib/sound";
import {
  Mail,
  Send,
  Copy,
  Check,
  Terminal,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  Phone,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../common/BrandIcons";
import { getApiBaseUrl } from "@/ui/lib/api";

export default function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [senderContact, setSenderContact] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [honeyPot, setHoneyPot] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const profile = PORTFOLIO_DATA.profile;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    sound.playSuccess();
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setIsSubmitting(true);
    setFieldErrors({});
    sound.playClick();

    const payload = {
      subject: subject.trim() || "Muhandislik / Loyiha bo'yicha murojaat",
      message: message.trim(),
      ...(senderContact.trim() ? { senderContact: senderContact.trim() } : {}),
      ...(senderEmail.trim() ? { senderEmail: senderEmail.trim() } : {}),
      ...(honeyPot ? { honeyPot } : {}),
    };

    try {
      const res = await fetch(`${getApiBaseUrl()}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const response = await res.json();

      if (res.ok && response?.success) {
        sound.playSuccess();
        setStatusMessage("DISPATCH_SUCCESS: Xabaringiz muvaffaqiyatli yetkazildi!");
        setMessage("");
        setSubject("");
        setSenderContact("");
        setSenderEmail("");
        setHoneyPot("");
        setFieldErrors({});
      } else {
        if (response?.fieldErrors) {
          setFieldErrors(response.fieldErrors);
        }
        setStatusMessage(`DISPATCH_FAILED: ${response?.error || response?.message || "Validation error"}`);
      }
    } catch {
      const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
        subject || "High-Impact Engineering Inquiry"
      )}&body=${encodeURIComponent(message)}`;
      window.location.href = mailto;
      setStatusMessage("INVOKED_LOCAL_MAILER");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatusMessage(null), 5000);
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-[#07090E]/80 border-t border-white/5 overflow-hidden">
      {/* Animated ambient backdrop */}
      <div className="absolute inset-0 bg-dots-cyber opacity-20 pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-160 h-80 bg-cyan-500/10 blur-[150px] pointer-events-none rounded-full animate-pulse-glow will-change-transform" />
      <div className="absolute top-10 right-10 w-120 h-75 bg-purple-500/10 blur-[140px] pointer-events-none rounded-full animate-float will-change-transform" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>DIRECT CHANNELS & ADVISORY</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans">
              Initiate Contact
            </h2>

            <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
              Open to senior architectural leadership, technical consulting, and high-impact fullstack & AI systems engineering roles worldwide.
            </p>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-emerald-500/30 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono text-emerald-300 font-semibold">
                  STATUS: AVAILABLE
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  Response SLA: Typically within 2–6 hours
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={profile.telegram}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                onMouseEnter={() => sound.playHover()}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 hover:border-blue-500/40 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                    <Send className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">Telegram Direct</div>
                    <div className="text-sm font-mono font-bold text-white group-hover:text-blue-300 transition-colors">
                      {profile.telegramUsername}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
              </a>

              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.02] border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">Primary Email</div>
                    <div className="text-sm font-mono font-bold text-white">
                      {profile.email}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(profile.email, "email")}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Copy email"
                >
                  {copiedKey === "email" ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                onMouseEnter={() => sound.playHover()}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 hover:border-sky-500/40 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
                    <LinkedinIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">LinkedIn Network</div>
                    <div className="text-sm font-mono font-bold text-white group-hover:text-sky-300 transition-colors">
                      /in/humoyun-vorlun
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition-all" />
              </a>

              {profile.phone && (
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  onClick={() => sound.playClick()}
                  onMouseEnter={() => sound.playHover()}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 hover:border-emerald-500/40 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-slate-400">Direct Phone</div>
                      <div className="text-sm font-mono font-bold text-white group-hover:text-emerald-300 transition-colors">
                        {profile.phone}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                </a>
              )}

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                onMouseEnter={() => sound.playHover()}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white/2 hover:bg-white/6 border border-white/10 hover:border-purple-500/40 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
                    <GithubIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">GitHub Code Repositories</div>
                    <div className="text-sm font-mono font-bold text-white group-hover:text-purple-300 transition-colors">
                      {profile.github.replace("https://", "")}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#05070B] border border-cyan-500/30 shadow-2xl shadow-cyan-950/40 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#090D15] border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                    <span>dispatch-message.sh</span>
                  </span>
                </div>
                <span className="font-mono text-[11px] text-emerald-400">
                  NESTJS API DISPATCH
                </span>
              </div>

              <form onSubmit={handleSendMessage} className="p-6 sm:p-8 space-y-5 font-mono text-xs">
                {/* Honeypot Spam Trap for Automated Bots */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="honeyPotField">Leave empty</label>
                  <input
                    id="honeyPotField"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeyPot}
                    onChange={(e) => setHoneyPot(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-2">
                    <span className="text-cyan-400">$</span> SENDER_CONTACT (Telefon yoki Telegram username):
                  </label>
                  <input
                    type="text"
                    value={senderContact}
                    onChange={(e) => setSenderContact(e.target.value)}
                    placeholder="+998 90 123 45 67 yoki @username"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/3 border border-white/10 focus:border-cyan-400 text-slate-100 placeholder-slate-600 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-2">
                    <span className="text-cyan-400">$</span> SENDER_EMAIL (Ixtiyoriy email):
                  </label>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="your.email@domain.com"
                    className={`w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border text-slate-100 placeholder-slate-600 outline-none transition-colors ${
                      fieldErrors.senderEmail ? "border-red-500/80 focus:border-red-400" : "border-white/10 focus:border-cyan-400"
                    }`}
                  />
                  {fieldErrors.senderEmail && (
                    <p className="text-[11px] text-red-400 mt-1">
                      {fieldErrors.senderEmail[0]}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-slate-400 mb-2">
                    <span className="text-cyan-400">$</span> SUBJECT_LINE:
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Senior Architecture Role / AI Platform Advisory"
                    className={`w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border text-slate-100 placeholder-slate-600 outline-none transition-colors ${
                      fieldErrors.subject ? "border-red-500/80 focus:border-red-400" : "border-white/10 focus:border-cyan-400"
                    }`}
                  />
                  {fieldErrors.subject && (
                    <p className="text-[11px] text-red-400 mt-1">
                      {fieldErrors.subject[0]}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-slate-400 mb-2">
                    <span className="text-cyan-400">$</span> PAYLOAD_BODY:
                  </label>
                  <textarea
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    placeholder="Describe project requirements, tech stack, or schedule an architectural discussion..."
                    className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-slate-100 placeholder-slate-600 outline-none transition-colors resize-none leading-relaxed ${
                      fieldErrors.message ? "border-red-500/80 focus:border-red-400" : "border-white/10 focus:border-cyan-400"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="text-[11px] text-red-400 mt-1">
                      {fieldErrors.message[0]}
                    </p>
                  )}
                </div>

                {statusMessage && (
                  <div
                    className={`p-3 rounded-xl border text-xs font-mono ${
                      statusMessage.includes("SUCCESS")
                        ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300"
                        : "bg-cyan-950/40 border-cyan-500/40 text-cyan-300"
                    }`}
                  >
                    {statusMessage}
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between">
                  <div className="text-[11px] text-slate-500">
                    Validated via NestJS API with PostgreSQL persistence
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    onMouseEnter={() => sound.playHover()}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs tracking-wider transition-all shadow-lg shadow-cyan-500/25 cursor-pointer disabled:opacity-50"
                  >
                    <span>{isSubmitting ? "DISPATCHING..." : "EXECUTE DISPATCH"}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

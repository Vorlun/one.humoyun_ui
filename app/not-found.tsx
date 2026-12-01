import React from "react";
import Link from "next/link";
import { Compass, Home, FolderGit2, Mail } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#05070d] text-slate-100 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(6,182,212,0.12),transparent_65%)] pointer-events-none" />
      <div className="relative max-w-lg w-full rounded-3xl bg-[#090D15]/90 border border-cyan-500/30 p-8 sm:p-10 text-center space-y-6 shadow-2xl backdrop-blur-xl">
        <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto">
          <Compass className="w-7 h-7" />
        </div>
        <div className="space-y-2">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
            ERROR 404 // ORBIT NOT FOUND
          </div>
          <h1 className="text-3xl font-extrabold text-white">Sahifa topilmadi</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Siz qidirayotgan manzil mavjud emas yoki boshqa koordinataga ko&apos;chirilgan.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-xs font-bold flex items-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Bosh sahifa</span>
          </Link>
          <Link
            href="/projects"
            className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-mono text-xs flex items-center gap-2 transition-colors"
          >
            <FolderGit2 className="w-4 h-4" />
            <span>Loyihalar</span>
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-mono text-xs flex items-center gap-2 transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Aloqa</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

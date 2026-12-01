"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#05070d] text-slate-100 flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full rounded-3xl bg-[#090D15] border border-red-500/30 p-8 text-center space-y-5 shadow-2xl">
          <h2 className="text-xl font-bold text-white">Kritik ilova xatoligi</h2>
          <p className="text-xs font-mono text-slate-400">
            {error.message || "Ilova ishga tushishida xatolik yuz berdi."}
          </p>
          <button
            onClick={reset}
            className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-xs font-bold cursor-pointer transition-colors"
          >
            Ilovani qayta yuklash
          </button>
        </div>
      </body>
    </html>
  );
}

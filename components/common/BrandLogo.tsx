"use client";

import React from "react";
import Image from "next/image";

export interface BrandLogoProps {
  size?: number;
  variant?: "mark" | "dark" | "light" | "mark-light";
  accentColor?: string;
  framed?: boolean;
  className?: string;
}

const SRC_MAP: Record<NonNullable<BrandLogoProps["variant"]>, string> = {
  mark: "/logo-mark.png",
  dark: "/logo-dark.png",
  light: "/logo-light.png",
  "mark-light": "/logo-mark-light.png",
};

export default function BrandLogo({
  size = 44,
  variant = "mark",
  accentColor = "#38bdf8",
  framed = true,
  className = "",
}: BrandLogoProps) {
  const src = SRC_MAP[variant];
  const isLight = variant === "light" || variant === "mark-light";
  const isFullCard = variant === "dark" || variant === "light";

  if (!framed) {
    return (
      <Image
        src={src}
        alt="Humoyun (Vorlun) H1 Logo"
        width={size}
        height={size}
        priority
        className={`object-contain select-none shrink-0 ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-xl border transition-all duration-300 shrink-0 select-none ${
        isLight ? "bg-white border-slate-300" : "bg-[#07111b]/95"
      } ${className}`}
      style={{
        width: size,
        height: size,
        borderColor: isLight ? undefined : `${accentColor}55`,
        boxShadow: isLight ? undefined : `0 0 18px ${accentColor}28, inset 0 1px 0 rgba(255,255,255,0.08)`,
      }}
    >
      <Image
        src={src}
        alt="Humoyun (Vorlun) H1 Logo"
        width={size}
        height={size}
        priority
        className={`w-full h-full object-contain ${isFullCard ? "p-0.5" : "p-1.5"} ${
          variant === "mark" ? "mix-blend-screen" : ""
        }`}
      />
    </div>
  );
}

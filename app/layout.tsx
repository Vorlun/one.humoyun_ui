import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/shared/providers/SmoothScrollProvider";
import LanguageProvider from "@/providers/LanguageProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://humoyun.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Humoyun Ruzimuratov (Vorlun) | AI-Powered Fullstack Developer & Software Engineer",
  description:
    "Portfolio & CV of Humoyun Ruzimuratov (Vorlun). Specializing in scalable backend APIs (NestJS, Prisma, PostgreSQL), modern responsive frontend interfaces (Next.js, React), and LLM-powered automation systems.",
  keywords: [
    "Humoyun Ruzimuratov",
    "Vorlun",
    "AI-Powered Fullstack Developer",
    "Software Engineer",
    "Next.js",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "OpenAI API",
    "Hujjat Plus",
    "Nyver ERP",
    "CDSV",
    "TUIT",
    "Tashkent",
  ],
  authors: [{ name: "Humoyun Ruzimuratov" }],
  creator: "Humoyun Ruzimuratov (Vorlun)",
  openGraph: {
    title: "Humoyun Ruzimuratov (Vorlun) | AI-Powered Fullstack Developer & Software Engineer",
    description:
      "Interactive 3D Portfolio & CV of Humoyun Ruzimuratov. Scalable backend architectures, responsive interfaces, and LLM automation systems.",
    url: siteUrl,
    siteName: "Humoyun (Vorlun) Portfolio",
    type: "website",
    locale: "uz_UZ",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Humoyun Ruzimuratov (Vorlun) — AI-Powered Fullstack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Humoyun Ruzimuratov (Vorlun) | AI-Powered Fullstack Developer",
    description:
      "Interactive 3D Solar System Portfolio & CV — Next.js, NestJS, PostgreSQL & AI Systems.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#07090e",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark antialiased scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#07090E] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-white"
      >
        <LanguageProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

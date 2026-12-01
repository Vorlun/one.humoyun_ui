import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Humoyun Ruzimuratov (Vorlun) — AI-Powered Fullstack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(path.join(process.cwd(), "public/logo-dark.png"));
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #05070d 0%, #0b1222 55%, #071a2b 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            fontSize: 22,
            color: "#38bdf8",
            letterSpacing: "0.14em",
          }}
        >
          <img
            src={logoDataUri}
            alt="H1 Logo"
            width={68}
            height={68}
            style={{
              borderRadius: "16px",
              border: "2px solid rgba(56, 189, 248, 0.45)",
            }}
          />
          <span>VORLUN // AI SYSTEMS & FULLSTACK ENGINEERING</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1 }}>
            Humoyun Ruzimuratov
          </div>
          <div style={{ fontSize: 30, color: "#94a3b8", maxWidth: "960px", lineHeight: 1.35 }}>
            3D Interactive Solar System CV • NestJS, Next.js, PostgreSQL, Prisma & LLM Automation
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#64748b",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
            paddingTop: "24px",
          }}
        >
          <span>one.humoyun@gmail.com</span>
          <span>Tashkent, Uzbekistan</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { company } from "./company";

export const ogSize = { width: 1200, height: 630 };

const INK = "#0a0e17";
const ACCENT = "#ff6a2b";
const LIGHT = "#f4f2ec";
const MUTED = "#b9bfcc";

/** The mark, drawn for the image renderer (explicit colours: it does not read CSS). Same geometry as components/Logo.tsx. */
function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <path d="M19.6 3H28.4L46 45H37.2L24 13.5L10.8 45H2Z" fill={LIGHT} />
      <path d="M18.85 24.6H29.15L31.5 30.2H16.5Z" fill={ACCENT} />
      <path d="M15.16 33.4H32.84L35.19 39H12.81Z" fill={LIGHT} />
    </svg>
  );
}

/** Renders a 1200x630 share image: the brand, a small label and a title, in Geist. */
export async function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  const fonts = path.join(process.cwd(), "app", "fonts");
  const [regular, semibold] = await Promise.all([readFile(path.join(fonts, "Geist-Regular.ttf")), readFile(path.join(fonts, "Geist-SemiBold.ttf"))]);
  const size = title.length > 90 ? 52 : title.length > 60 ? 60 : 68;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: INK,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          color: LIGHT,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Mark size={60} />
          <div style={{ display: "flex", fontSize: 36, letterSpacing: -0.7 }}>
            <span style={{ fontWeight: 600 }}>Avenstack</span>
            <span style={{ fontWeight: 400, color: MUTED, marginLeft: -6 }}>Tech</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: ACCENT, fontWeight: 600 }}>{eyebrow}</div>
          <div style={{ display: "flex", fontSize: size, lineHeight: 1.06, letterSpacing: -2, fontWeight: 600, maxWidth: 1000 }}>{title}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24, color: MUTED }}>
          <div style={{ display: "flex" }}>{company.positioning}</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}

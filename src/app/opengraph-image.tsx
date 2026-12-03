import { PROFILE } from "@/data/profile";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = `${PROFILE.name} — ${PROFILE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#efe8db";
const BRASS = "#cdb07c";

/** Cormorant Garamond as TTF (the only format the image renderer reads), or null offline. */
async function loadSerif(italic: boolean): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital@${italic ? 1 : 0}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const [regular, italic, portrait] = await Promise.all([
    loadSerif(false),
    loadSerif(true),
    readFile(join(process.cwd(), "public", PROFILE.portrait)),
  ]);
  const fonts = [
    regular && { name: "Cormorant", data: regular, style: "normal" as const, weight: 400 as const },
    italic && { name: "Cormorant", data: italic, style: "italic" as const, weight: 400 as const },
  ].filter((f) => f !== null);
  const [firstName, ...rest] = PROFILE.name.split(" ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          background: "radial-gradient(ellipse 70% 80% at 80% 0%, #2a2216 0%, #0b0a08 70%)",
          color: INK,
          fontFamily: fonts.length ? "Cormorant" : "serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, color: BRASS, fontSize: 22, letterSpacing: 6 }}>
            <div style={{ width: 48, height: 1, background: BRASS }} />
            FRONTEND ENGINEER
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontSize: 118, lineHeight: 0.95 }}>
            <span>{firstName}</span>
            <span style={{ fontStyle: "italic", color: BRASS }}>{rest.join(" ")}</span>
          </div>
          <div style={{ marginTop: 34, fontSize: 36, lineHeight: 1.3, color: "rgba(239,232,219,0.82)" }}>
            Real-time trading interfaces — React, TypeScript, Web Workers.
          </div>
          <div style={{ marginTop: 34, fontSize: 24, letterSpacing: 4, color: "rgba(239,232,219,0.55)" }}>
            THEABGARG.COM
          </div>
        </div>
        <div style={{ display: "flex", position: "relative", width: 340, height: 425 }}>
          <div
            style={{
              position: "absolute",
              top: -16,
              left: 16,
              width: 340,
              height: 425,
              border: `1px solid ${BRASS}`,
              borderTopLeftRadius: 170,
              borderTopRightRadius: 170,
            }}
          />
          <img
            src={`data:image/jpeg;base64,${portrait.toString("base64")}`}
            width={340}
            height={425}
            alt=""
            style={{ objectFit: "cover", borderTopLeftRadius: 170, borderTopRightRadius: 170 }}
          />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}

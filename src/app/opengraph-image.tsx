import { PROFILE } from "@/data/profile";
import { ImageResponse } from "next/og";

export const alt = `${PROFILE.name} — ${PROFILE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#050505",
          color: "#f5f5f5",
          fontFamily: "monospace",
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 700 }}>{PROFILE.name}</div>
        <div style={{ marginTop: 28, fontSize: 38, lineHeight: 1.35, color: "rgba(255,255,255,0.78)" }}>
          {PROFILE.tagline}
        </div>
        <div style={{ marginTop: 56, display: "flex", gap: 16, fontSize: 28 }}>
          <span style={{ color: "#4ade80" }}>100.03 bid</span>
          <span style={{ color: "rgba(255,255,255,0.4)" }}>·</span>
          <span style={{ color: "#f87171" }}>100.05 ask</span>
          <span style={{ color: "rgba(255,255,255,0.4)" }}>·</span>
          <span style={{ color: "rgba(255,255,255,0.6)" }}>theabgarg.com</span>
        </div>
      </div>
    ),
    size,
  );
}

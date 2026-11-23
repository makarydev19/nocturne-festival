import { ImageResponse } from "next/og";

export const alt = "NOCTURNE 27 — 06—08.08.27 · Kessler Works";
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
          padding: "0 72px",
          background: "#07070A",
          backgroundImage: "radial-gradient(circle at 85% 40%, rgba(123,59,255,.55) 0%, rgba(123,59,255,0) 55%)",
          color: "#EDEBF2",
        }}
      >
        <div style={{ fontSize: 220, fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 0.85 }}>NOCTURNE</div>
        <div style={{ marginTop: 40, fontSize: 36, color: "#C6FF1A", letterSpacing: "0.12em", fontFamily: "monospace" }}>
          06—08.08.27 · KESSLER WORKS
        </div>
      </div>
    ),
    size,
  );
}

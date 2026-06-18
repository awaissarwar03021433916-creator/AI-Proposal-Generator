import { ImageResponse } from "next/og";

// ── Image metadata ──────────────────────────────────────────────────────────
export const alt = "Zyverra Labs — AI Proposal Generator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// ── Branded social share image (Open Graph / Twitter) ───────────────────────
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 80px",
          background: "linear-gradient(135deg, #161a2b 0%, #333D79 58%, #5A66B0 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 76,
              height: 76,
              borderRadius: 18,
              background: "linear-gradient(135deg, #333D79 0%, #5A66B0 55%, #C26C8E 100%)",
            }}
          >
            <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
              <path d="M20 20H44V25.5L29 43.5H44V49H20V43.5L35 25.5H20V20Z" fill="white" />
            </svg>
          </div>
          <div style={{ display: "flex", marginLeft: 22, fontSize: 34, fontWeight: 700 }}>
            Zyverra Labs
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.35)",
              fontSize: 22,
              color: "rgba(255,255,255,0.92)",
              marginBottom: 26,
            }}
          >
            Powered by AI
          </div>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Client-Ready Proposals
          </div>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#e9b9cb" }}>
            in Seconds
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 30, color: "rgba(255,255,255,0.82)", maxWidth: 900 }}>
            Features, timeline & pricing — structured and ready to send.
          </div>
        </div>

        {/* Footer row */}
        <div style={{ display: "flex", alignItems: "center", fontSize: 24, color: "rgba(255,255,255,0.85)" }}>
          <div style={{ display: "flex" }}>Features · Timeline · Pricing — ready to send</div>
          <div style={{ display: "flex", marginLeft: 28, color: "rgba(255,255,255,0.5)" }}>
            zyverra-labs.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}

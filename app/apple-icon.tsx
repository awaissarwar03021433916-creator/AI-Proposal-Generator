import { ImageResponse } from "next/og";

// Apple touch icon (iOS home screen / Safari). iOS applies rounded corners.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #333D79 0%, #5A66B0 55%, #C26C8E 100%)",
        }}
      >
        <svg width="110" height="110" viewBox="0 0 64 64" fill="none">
          <path d="M20 20H44V25.5L29 43.5H44V49H20V43.5L35 25.5H20V20Z" fill="white" />
        </svg>
      </div>
    ),
    { ...size },
  );
}

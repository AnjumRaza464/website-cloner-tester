import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "UniKyn — Where unicorns are born";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "90px",
          background:
            "radial-gradient(1000px 600px at 75% 25%, #7a1e6b 0%, #1a0a18 55%, #080609 100%)",
          color: "#fffaf5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#f6b8e0",
            letterSpacing: 6,
            fontSize: 24,
            textTransform: "uppercase",
          }}
        >
          <div style={{ width: 48, height: 2, background: "#f02b9b" }} />
          AI-native venture studio
        </div>
        <div
          style={{
            fontSize: 118,
            fontWeight: 800,
            lineHeight: 1,
            marginTop: 28,
          }}
        >
          UniKyn
        </div>
        <div
          style={{
            fontSize: 44,
            fontStyle: "italic",
            color: "#f6b8e0",
            marginTop: 20,
          }}
        >
          Where unicorns are born.
        </div>
      </div>
    ),
    size
  );
}

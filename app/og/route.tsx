import { ImageResponse } from "next/og";

export const runtime = "edge";

/**
 * Per-page share images. Every page used to share one og-image.png, so a blog
 * post and a case study looked identical in a LinkedIn feed. createMetadata
 * points each page here with its own title; the look follows the Moonlit Tide
 * kit (Deep Sea ground, Moon Pearl type, Sunset Coral and Mango accents).
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const raw = (searchParams.get("title") ?? "Fractional Customer Success & Operations").slice(0, 120);
  const title = raw.replace(/\s*\|\s*Jesel Cura\s*$/i, "");
  const eyebrow = (searchParams.get("eyebrow") ?? "Jesel Cura · Customer Success & Operations").slice(0, 60);
  const size = title.length > 70 ? 60 : title.length > 40 ? 72 : 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0F2C4C",
          padding: "72px 80px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 420,
            height: 420,
            borderRadius: 9999,
            border: "28px solid #FF6B57",
            opacity: 0.9,
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 14, height: 14, borderRadius: 9999, background: "#FF6B57" }} />
          <div style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#7FD6C2" }}>{eyebrow}</div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: size,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: -1,
            textTransform: "uppercase",
            color: "#F7F2E8",
            maxWidth: 940,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700, color: "#F7F2E8" }}>
            <span>Jesel</span>
            <span style={{ color: "#FF6B57" }}>Cura</span>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#FFB627" }}>jeselcura.me</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" },
    },
  );
}

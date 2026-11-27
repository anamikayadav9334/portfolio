import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = "Anamika Yadav — Software & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// 1200×630 social preview: forest background, name, headline in gold.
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
          padding: "80px 96px",
          background: "radial-gradient(circle at 85% 15%, #D4B26A26, transparent 45%), #0F1A16",
          color: "#E8EDE9",
        }}
      >
        <div style={{ display: "flex", color: "#D4B26A", fontSize: 30, fontFamily: "monospace" }}>
          Software & AI Engineer
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700, marginTop: 18, letterSpacing: -2 }}>
          {profile.name}
          <span style={{ color: "#D4B26A" }}>.</span>
        </div>
        <div style={{ display: "flex", color: "#D4B26A", fontSize: 42, marginTop: 24, maxWidth: 900 }}>
          {profile.headline}
        </div>
        <div style={{ display: "flex", marginTop: 56, height: 4, width: 160, background: "#D4B26A" }} />
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Favicon: gold "AY" monogram on forest background.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0F1A16",
          border: "3px solid #D4B26A",
          borderRadius: 14,
          color: "#D4B26A",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        AY
      </div>
    ),
    size,
  );
}

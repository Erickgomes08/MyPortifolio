import { ImageResponse } from "next/og";
import { site } from "@/lib/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          backgroundColor: "#0b0b0b",
          backgroundImage:
            "linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#f5f5f3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#ff3b30" }} />
          <span style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#a3a3a0" }}>
            {site.role}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            Construindo
          </span>
          <span style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            interfaces.
          </span>
          <span style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: "#ff3b30" }}>
            Criando identidades.
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <span style={{ fontSize: 28, color: "#f5f5f3" }}>{site.fullName}</span>
          <span style={{ fontSize: 20, letterSpacing: 2, color: "#6b6b68", textTransform: "uppercase" }}>
            erickgomes.dev
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}

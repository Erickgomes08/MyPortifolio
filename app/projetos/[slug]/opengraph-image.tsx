import { ImageResponse } from "next/og";
import { projects } from "@/lib/data/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const name = project?.name ?? "Projeto";
  const summary = project?.summary ?? "";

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
            Case study
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span style={{ fontSize: 104, fontWeight: 700, lineHeight: 1, letterSpacing: -2 }}>
            {name}
          </span>
          <span style={{ fontSize: 30, color: "#a3a3a0", maxWidth: 900 }}>{summary}</span>
        </div>

        <span style={{ fontSize: 20, letterSpacing: 2, color: "#6b6b68", textTransform: "uppercase" }}>
          erickgomes.dev
        </span>
      </div>
    ),
    { ...size }
  );
}

import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "linear-gradient(135deg, #0F172A 0%, #111f3d 45%, #1e1b4b 100%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -120,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(37,99,235,0.55) 0%, rgba(37,99,235,0) 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -200,
            left: -100,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(6,182,212,0.45) 0%, rgba(6,182,212,0) 70%)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "linear-gradient(135deg,#2563EB,#8B5CF6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            {siteConfig.initials}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, fontWeight: 600 }}>{siteConfig.name}</span>
            <span style={{ fontSize: 22, color: "#94A3B8" }}>
              {siteConfig.currentRole.title} · {siteConfig.location}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1.8,
              maxWidth: 940,
              display: "flex",
            }}
          >
            Software Engineer Building Scalable Digital Experiences
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#94A3B8",
              maxWidth: 880,
              lineHeight: 1.4,
              display: "flex",
            }}
          >
            Performance-obsessed engineering across React, Next.js, TypeScript,
            Node.js and cloud-native delivery.
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {["Python", "FastAPI", "REST APIs", "Next.js", "Drupal", "Docker", "AWS"].map(
            (tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  padding: "10px 22px",
                  borderRadius: 9999,
                  border: "1px solid rgba(148,163,184,0.35)",
                  fontSize: 22,
                  color: "#CBD5E1",
                }}
              >
                {tech}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    size,
  );
}

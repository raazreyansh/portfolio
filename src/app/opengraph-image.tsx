import { ImageResponse } from "next/og";

export const alt = "Satyam Kumar | Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#020617",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Background accent */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            left: "-100px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "rgba(37, 99, 235, 0.12)",
            filter: "blur(80px)",
          }}
        />

        {/* Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(34, 197, 94, 0.1)",
            border: "1px solid rgba(34, 197, 94, 0.3)",
            borderRadius: "999px",
            padding: "6px 16px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#22C55E",
            }}
          />
          <span style={{ color: "#22C55E", fontSize: "14px", fontWeight: 600 }}>
            Open to Opportunities
          </span>
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: "80px",
            fontWeight: 800,
            color: "#F8FAFC",
            lineHeight: 1.05,
            marginBottom: "20px",
            letterSpacing: "-2px",
          }}
        >
          SATYAM KUMAR
        </div>

        {/* Title */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "24px",
            color: "#94A3B8",
            fontWeight: 500,
            marginBottom: "48px",
          }}
        >
          <span>Software Engineer</span>
          <span style={{ color: "#1E293B" }}>•</span>
          <span>Full Stack Developer</span>
          <span style={{ color: "#1E293B" }}>•</span>
          <span>AI Developer</span>
        </div>

        {/* Tech pills */}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL"].map(
            (tech) => (
              <div
                key={tech}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  padding: "6px 14px",
                  color: "#94A3B8",
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: "monospace",
                }}
              >
                {tech}
              </div>
            )
          )}
        </div>

        {/* URL */}
        <div
          style={{
            position: "absolute",
            bottom: "60px",
            right: "80px",
            color: "#3B82F6",
            fontSize: "18px",
            fontWeight: 600,
          }}
        >
          satyamkumar.dev
        </div>
      </div>
    ),
    { ...size }
  );
}

import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Shoxjahon Bekchanov — Full-Stack Developer | ShoxjahonOS";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 80% 20%, rgba(56, 189, 248, 0.22), transparent 45%), radial-gradient(circle at 18% 85%, rgba(16, 185, 129, 0.16), transparent 45%), #0f1115",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            color: "rgba(248, 250, 252, 0.72)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 22,
                color: "#fff",
              }}
            >
              SB
            </div>
            <span style={{ fontWeight: 600, color: "#fff" }}>ShoxjahonOS</span>
          </div>
          <span>shoxjahonos.vercel.app</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            Shoxjahon Bekchanov
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 500,
              color: "rgba(186, 230, 253, 0.92)",
            }}
          >
            Full-Stack Developer · Telegram Bots · SaaS · AI
          </div>
          <div
            style={{
              fontSize: 24,
              color: "rgba(248, 250, 252, 0.65)",
              marginTop: 6,
            }}
          >
            Khiva, Khorezm, Uzbekistan — Interactive OS Portfolio
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            fontSize: 20,
            color: "rgba(248, 250, 252, 0.78)",
          }}
        >
          {["Next.js", "TypeScript", "Python", "Supabase", "Telegram Mini Apps"].map(
            (tech) => (
              <div
                key={tech}
                style={{
                  padding: "10px 20px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.16)",
                }}
              >
                {tech}
              </div>
            )
          )}
        </div>
      </div>
    ),
    size
  );
}

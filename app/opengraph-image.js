import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

/**
 * Code-generated Open Graph / Twitter share image (1200x630).
 *
 * This is NOT a raster asset shipped in /public — it is rendered on demand from
 * JSX by next/og, matching the "prefer code-based visual systems" rule. Next
 * auto-applies it to og:image and twitter:image for the Home route.
 */
export const alt = "Techno Solutions — one platform, five disciplines";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#0A0C10",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(77,130,245,0.35), transparent 55%), radial-gradient(circle at 12% 90%, rgba(63,216,196,0.18), transparent 50%)",
          color: "#EEF1F6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #3FD8C4, #4D82F5)",
              display: "flex",
            }}
          />
          <div style={{ fontSize: "30px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            {SITE_NAME}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: "900px",
            }}
          >
            One platform. Five disciplines.
          </div>
          <div style={{ fontSize: "30px", color: "#9AA4B2" }}>
            Digital · Energy · Cyber · Smart · Design
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px", color: "#66707E", fontSize: "24px" }}>
          <div style={{ width: "40px", height: "3px", background: "#4D82F5", borderRadius: "999px" }} />
          Enterprise Technology Group · Syria · UAE · Iraq
        </div>
      </div>
    ),
    { ...size }
  );
}

import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const dynamic = "force-static";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.seo.title;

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
          padding: "0 80px",
          backgroundColor: "#0e0e10",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "8px",
          }}
        >
          <span
            style={{
              fontSize: 22,
              letterSpacing: 12,
              color: "#9a9aa0",
              textTransform: "uppercase",
            }}
          >
            Fotografia profissional
          </span>
          <span style={{ fontSize: 88, letterSpacing: -2, fontWeight: 600 }}>
            {site.brand.name}
          </span>
          <span
            style={{
              fontSize: 30,
              letterSpacing: 14,
              color: "#c9c9cf",
              textTransform: "uppercase",
            }}
          >
            {site.brand.suffix}
          </span>
        </div>
      </div>
    ),
    size
  );
}
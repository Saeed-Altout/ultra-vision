import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Ultra Vision — Authorized Samsung Ultrasound Distributor";

export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "linear-gradient(135deg, #070E2E 0%, #0A1A5C 45%, #1A3FD1 100%)",
        color: "#FFFFFF",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: "linear-gradient(135deg, #1A3FD1, #29B6F6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            fontWeight: 900,
          }}
        >
          UV
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 28, fontWeight: 800 }}>Ultra Vision</span>
          <span style={{ fontSize: 16, color: "#7DD3FC" }}>
            Authorized Samsung Healthcare Partner · Syria
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 920 }}>
        <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.1 }}>
          Clearer Vision. Sharper Diagnosis.
        </div>
        <div style={{ fontSize: 28, color: "rgba(255,255,255,0.82)" }}>
          Samsung Ultrasound Systems · HERA Z20 · V5 · V8 · RS85 Prestige · HM70 EVO
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.18)",
          paddingTop: 24,
          fontSize: 20,
          color: "#BAE6FD",
        }}
      >
        <span>Crystal Architecture™ · Live ViewAssist™ · BiometryAssist™</span>
        <span>Sales · Installation · Training · Service</span>
      </div>
    </div>,
    size,
  );
}

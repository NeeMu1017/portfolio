import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(180deg, #c7d2fe 0%, #ddd6fe 35%, #fbcfe8 75%, #fed7aa 100%)",
          color: "#1f1645",
        }}
      >
        <div style={{ fontSize: 28, color: "#7c3aed", letterSpacing: 6 }}>
          PHYSICS × CODE
        </div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 20 }}>{profile.name}</div>
        <div style={{ fontSize: 36, color: "#5d5683", marginTop: 16 }}>{profile.title}</div>
        <div
          style={{
            marginTop: 48,
            width: 160,
            height: 6,
            background: "#ec4899",
            borderRadius: 3,
          }}
        />
      </div>
    ),
    size,
  );
}

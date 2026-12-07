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
          background: "radial-gradient(circle at 70% 40%, #6d4aff 0%, #3a1f8f 40%, #0b0620 80%)",
          color: "#f5f3ff",
        }}
      >
        <div style={{ fontSize: 28, color: "#ff7a59", letterSpacing: 6 }}>
          PHYSICS × CODE
        </div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 20 }}>{profile.name}</div>
        <div style={{ fontSize: 36, color: "#b3abd6", marginTop: 16 }}>{profile.title}</div>
        <div
          style={{
            marginTop: 48,
            width: 160,
            height: 6,
            background: "#ff7a59",
            borderRadius: 3,
          }}
        />
      </div>
    ),
    size,
  );
}

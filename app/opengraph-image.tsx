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
          background: "radial-gradient(circle at 75% 30%, #0f2a5c 0%, #050b1a 60%)",
          color: "#e6eefc",
        }}
      >
        <div style={{ fontSize: 28, color: "#22d3ee", letterSpacing: 6 }}>
          PHYSICS × CODE
        </div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 20 }}>{profile.name}</div>
        <div style={{ fontSize: 36, color: "#93a4c3", marginTop: 16 }}>{profile.title}</div>
        <div
          style={{
            marginTop: 48,
            width: 160,
            height: 6,
            background: "#22d3ee",
            borderRadius: 3,
          }}
        />
      </div>
    ),
    size,
  );
}

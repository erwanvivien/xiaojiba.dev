import { ImageResponse } from "next/og";

export const alt = "Erwan Vivien — Product-minded Full-Stack Engineer";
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
          justifyContent: "center",
          padding: "80px",
          background: "#0b0c0e",
          color: "#ececea",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 64,
            height: 6,
            background: "#ff7a45",
            marginBottom: 40,
          }}
        />
        <div style={{ display: "flex", fontSize: 68, fontWeight: 700, letterSpacing: -2 }}>
          Erwan Vivien
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 34,
            color: "#a3a5ac",
            maxWidth: 900,
          }}
        >
          Product-minded full-stack engineer
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 16,
            fontSize: 26,
            color: "#6e7078",
          }}
        >
          Web performance · Browser rendering · Rust & WebAssembly
        </div>
      </div>
    ),
    { ...size }
  );
}

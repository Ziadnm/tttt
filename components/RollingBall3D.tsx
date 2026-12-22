"use client";

/**
 * Placeholder for the real Rolling Ball 3D game component.
 * Replace this file's contents with the actual game component
 * (a default-exported React component). It must be client-only:
 * the game canvas is loaded with ssr: false in app/page.tsx.
 */
export default function RollingBall3D() {
  return (
    <div
      style={{
        display: "flex",
        height: "100dvh",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        textAlign: "center",
        color: "#f4f6f8",
      }}
    >
      <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>
        Rolling Ball 3D
      </h1>
      <p style={{ fontSize: 14, color: "#9aa4b0" }}>
        Game component placeholder — add your game at components/RollingBall3D.
      </p>
    </div>
  );
}

"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";

const GameStage = dynamic(() => import("@/components/RollingBall3D"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        display: "flex",
        height: "100dvh",
        alignItems: "center",
        justifyContent: "center",
        color: "#9aa4b0",
        fontSize: 14,
      }}
    >
      Loading game…
    </div>
  ),
});

type ErrorBoundaryProps = { children: ReactNode };
type ErrorBoundaryState = { error: Error | null };

class GameErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            display: "flex",
            height: "100dvh",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            padding: 24,
            textAlign: "center",
            color: "#f4f6f8",
          }}
        >
          <h1 style={{ fontSize: 20, margin: 0 }}>Game failed to load</h1>
          <p style={{ fontSize: 14, color: "#9aa4b0", maxWidth: 480 }}>
            The 3D game component could not be mounted. Check that
            components/RollingBall3D exists and exports a default React
            component.
          </p>
          <pre
            style={{
              fontSize: 12,
              color: "#e5484d",
              whiteSpace: "pre-wrap",
              maxWidth: "100%",
              overflow: "auto",
            }}
          >
            {this.state.error.message}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function Page() {
  return (
    <main className="game-viewport">
      <GameErrorBoundary>
        <GameStage />
      </GameErrorBoundary>
    </main>
  );
}

import React from "react";
import { AbsoluteFill } from "remotion";

export const Terminal: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 10,
          overflow: "hidden",
          boxShadow: "0 22px 70px 4px rgba(0, 0, 0, 0.2)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Title Bar */}
        <div
          style={{
            height: 52,
            backgroundColor: "#e4e4e4",
            display: "flex",
            alignItems: "center",
            paddingLeft: 20,
            paddingRight: 20,
            borderBottom: "1px solid #d0d0d0",
          }}
        >
          {/* Traffic Lights */}
          <div style={{ display: "flex", gap: 8 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                backgroundColor: "#ff5f57",
              }}
            />
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                backgroundColor: "#febc2e",
              }}
            />
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                backgroundColor: "#28c840",
              }}
            />
          </div>
          {/* Title */}
          <div
            style={{
              flex: 1,
              textAlign: "center",
              color: "#4d4d4d",
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            Terminal
          </div>
          {/* Spacer for symmetry */}
          <div style={{ width: 54 }} />
        </div>

        {/* Terminal Content */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#ffffff",
            padding: 20,
            fontFamily: "Menlo, Monaco, 'Courier New', monospace",
            fontSize: 24,
            lineHeight: 1.6,
            color: "#1d1d1f",
          }}
        >
          {/* Prompt Line */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ color: "#007aff" }}>~</span>
            <span style={{ color: "#1d1d1f", marginLeft: 8 }}>$</span>
            <span
              style={{
                marginLeft: 8,
                width: 12,
                height: 28,
                backgroundColor: "#1d1d1f",
                display: "inline-block",
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

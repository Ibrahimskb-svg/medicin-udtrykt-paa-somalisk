"use client";

export function Section({ title, color, index, children }) {
  return (
    <div style={{ marginBottom: "32px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
        <span
          aria-hidden="true"
          style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            width: "26px", height: "26px", borderRadius: "50%",
            background: color, color: "#fff", fontSize: "12.5px", fontWeight: 800,
            flexShrink: 0,
          }}
        >
          {index}
        </span>
        <h3 style={{ fontSize: "17px", fontWeight: 800, color, margin: 0 }}>{title}</h3>
      </div>
      <div style={{ fontSize: "15px", color: "var(--text)", paddingInlineStart: "36px" }}>{children}</div>
    </div>
  );
}

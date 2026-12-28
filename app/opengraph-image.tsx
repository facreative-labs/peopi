import { ImageResponse } from "next/og";

export const alt = "Peopi — AI usability testing for web apps";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        color: "#181714",
        background: "#b69bff",
        padding: "60px 75px",
        fontWeight: 700,
      }}
    >
      <div style={{ display: "flex", fontSize: 66, letterSpacing: "-5px" }}>peopi</div>
      <div
        style={{
          display: "flex",
          fontSize: 100,
          letterSpacing: "-6px",
          lineHeight: 1.04,
          marginTop: 72,
          maxWidth: 1050,
        }}
      >
        See your product through different eyes.
      </div>
      <div style={{ display: "flex", marginTop: 56, fontSize: 34, letterSpacing: "-1px" }}>
        AI usability testing for web apps
      </div>
      <svg
        width="230"
        height="160"
        viewBox="0 0 230 160"
        style={{ position: "absolute", top: 20, right: 50, transform: "rotate(12deg)" }}
      >
        <ellipse cx="70" cy="80" rx="45" ry="68" fill="white" stroke="#181714" strokeWidth="6" />
        <ellipse cx="160" cy="80" rx="45" ry="68" fill="white" stroke="#181714" strokeWidth="6" />
        <ellipse cx="53" cy="94" rx="22" ry="37" fill="#181714" />
        <ellipse cx="143" cy="94" rx="22" ry="37" fill="#181714" />
      </svg>
    </div>,
    size,
  );
}

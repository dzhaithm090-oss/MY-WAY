import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// The MY WAY rising-path mark, as an SVG data-URI (white path, gold summit).
const MARK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="112" height="112">` +
      `<path d="M8 37 L16 13 L24 26 L32 13 L40 24" fill="none" stroke="#f7f9ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="32" cy="13" r="3.4" fill="#a9b2f5"/>` +
      `</svg>`,
  );

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#17304f",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MARK} width={112} height={112} alt="MY WAY" />
      </div>
    ),
    size,
  );
}

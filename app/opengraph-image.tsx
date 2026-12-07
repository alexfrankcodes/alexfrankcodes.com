import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Alex Frank, software engineer at Southwest Airlines";

// mirror the light theme tokens in globals.css
const BACKGROUND = "rgb(255, 255, 255)";
const FOREGROUND = "rgb(17, 20, 26)";
const BODY = "rgb(51, 57, 67)";
const BORDER = "rgb(226, 229, 234)";
const ACCENT = "rgb(31, 79, 209)";

// Static instances cut from GeistVF.woff: the image renderer cannot read
// variable fonts, and without these it falls back to a different typeface.
const loadFont = (file: URL) => fetch(file).then((res) => res.arrayBuffer());

export default async function Image() {
  const [regular, semiBold] = await Promise.all([
    loadFont(new URL("./fonts/Geist-Regular.ttf", import.meta.url)),
    loadFont(new URL("./fonts/Geist-SemiBold.ttf", import.meta.url)),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          backgroundColor: BACKGROUND,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 128,
              fontWeight: 600,
              color: FOREGROUND,
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            Alex Frank
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 44,
              color: BODY,
              marginTop: 32,
            }}
          >
            Software engineer at Southwest Airlines
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            fontWeight: 600,
            color: ACCENT,
            borderTop: `2px solid ${BORDER}`,
            paddingTop: 32,
          }}
        >
          alexfrankcodes.com
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: semiBold, weight: 600, style: "normal" },
      ],
    }
  );
}

import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "10 Mahra — Nepali card game played with friends on the same Wi-Fi network";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social card for the 10 Mahra subdomain, shared by the landing page and
 * the privacy policy (both reference /10mahra/opengraph-image).
 *
 * No Devanagari here on purpose — same satori limitation noted in
 * app/typeshala/opengraph-image.tsx: its bundled fonts carry no
 * Devanagari coverage, so दस would render as empty boxes. The Devanagari
 * name is in the title tag and the visible h1, where it is indexed.
 */
const CREAM = "#fbf4e7";
const GOLD = "#f2c14e";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          // Deep green felt-and-gold table palette: recognisable as a card
          // game at a glance, and distinct from both the portfolio's near-
          // black/teal and Typeshala's crimson/cream.
          background: "#14532d",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: GOLD,
              fontFamily: "sans-serif",
            }}
          >
            Nepali card game
          </div>

          <div
            style={{
              fontSize: 92,
              fontWeight: 700,
              color: CREAM,
              fontFamily: "sans-serif",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              marginTop: 18,
            }}
          >
            10 Mahra
          </div>

          <div
            style={{
              fontSize: 36,
              color: CREAM,
              fontFamily: "sans-serif",
              lineHeight: 1.35,
              marginTop: 18,
              maxWidth: 900,
            }}
          >
            Play with friends on the same Wi-Fi network. No account, no
            tracking.
          </div>

          <div
            style={{
              fontSize: 25,
              color: "rgba(251, 244, 231, 0.72)",
              fontFamily: "sans-serif",
              marginTop: 26,
            }}
          >
            Four players · Two teams · First to three tens wins
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 14 }}>
            {["Wi-Fi", "Bluetooth", "No account"].map((label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  border: `2px solid ${CREAM}`,
                  borderRadius: 999,
                  padding: "10px 24px",
                  fontSize: 26,
                  color: CREAM,
                  fontFamily: "sans-serif",
                }}
              >
                {label}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 24,
              color: GOLD,
              fontFamily: "monospace",
            }}
          >
            10
          </div>
        </div>
      </div>
    ),
    size,
  );
}

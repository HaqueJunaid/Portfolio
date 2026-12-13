/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { OG_TECH_CHIPS, SITE_NAME } from "@/app/constants";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_IMAGE_ALT =
  "Junaid Haque — Full-Stack & DevOps Engineer Portfolio";

export async function createSocialPreviewImage() {
  const sketchBuffer = await readFile(
    join(process.cwd(), "public", "junaid-right-sketch.png")
  );
  const sketchDataUri = `data:image/png;base64,${sketchBuffer.toString("base64")}`;

  const ruledLines = Array.from({ length: 18 }, (_, index) => index);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#faf9f6",
          color: "#18181b",
          overflow: "hidden",
          fontFamily: "sans-serif",
          border: "12px solid #f2efe9",
        }}
      >
        {/* Subtle ruled notebook horizontal lines */}
        {ruledLines.map((line) => (
          <div
            key={line}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 34 * (line + 1),
              height: 1,
              backgroundColor: "#e6e2dc",
              opacity: 0.75,
            }}
          />
        ))}

        {/* Soft notebook left margin accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 44,
            width: 2,
            backgroundColor: "#f3d2cc",
            opacity: 0.85,
          }}
        />

        {/* Main 2-column content layout */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            justifyContent: "space-between",
            padding: "42px 52px 38px 66px",
          }}
        >
          {/* Left Column: Brand, Headline, Summary, Stack Chips */}
          <div
            style={{
              width: "62%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Header Strip */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 9999,
                    backgroundColor: "#18181b",
                  }}
                />
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: "#18181b",
                    }}
                  >
                    {SITE_NAME}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      letterSpacing: "0.14em",
                      color: "#78716c",
                      marginTop: 2,
                    }}
                  >
                    FULL-STACK & DEVOPS PORTFOLIO
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 9999,
                    backgroundColor: "#bbf7d0",
                    border: "2px solid #166534",
                  }}
                />
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 9999,
                    backgroundColor: "#fef08a",
                    border: "2px solid #854d0e",
                  }}
                />
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 9999,
                    backgroundColor: "#fecaca",
                    border: "2px solid #991b1b",
                  }}
                />
              </div>
            </div>

            {/* Hero Display + Summary */}
            <div style={{ display: "flex", flexDirection: "column", marginTop: 10 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                <span
                  style={{
                    fontSize: 66,
                    fontWeight: 800,
                    lineHeight: 1.0,
                    letterSpacing: "0.01em",
                    color: "#18181b",
                  }}
                >
                  JUNAID HAQUE
                </span>
                {/* Hand-drawn style orange pen underline */}
                <svg
                  width="460"
                  height="16"
                  viewBox="0 0 460 16"
                  style={{ marginTop: 6 }}
                >
                  <path
                    d="M 4 8 Q 160 2 310 8 T 454 6"
                    fill="none"
                    stroke="#ea580c"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 70 13 Q 230 9 390 13"
                    fill="none"
                    stroke="#ea580c"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeOpacity="0.6"
                  />
                </svg>
              </div>

              <span
                style={{
                  marginTop: 18,
                  fontSize: 24,
                  lineHeight: 1.42,
                  color: "#44403c",
                }}
              >
                Building resilient web platforms and automated cloud
                infrastructure.
              </span>

              {/* Protocol-style compact tech badge grid */}
              <div
                style={{
                  marginTop: 22,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                  maxWidth: 620,
                }}
              >
                {OG_TECH_CHIPS.map((chip) => (
                  <div
                    key={chip}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "6px 12px",
                      backgroundColor: "#ffffff",
                      border: "1px solid #d6d3ce",
                      borderRadius: 6,
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: "#18181b",
                      boxShadow: "0 2px 0 rgba(24,24,27,0.05)",
                    }}
                  >
                    {chip}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Footer Credit Row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                paddingTop: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 12px",
                    borderRadius: 6,
                    backgroundColor: "#d1fae5",
                    border: "1px solid #6ee7b7",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: "#064e3b",
                  }}
                >
                  ● AVAILABLE FOR HIRE
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "6px 12px",
                    borderRadius: 6,
                    backgroundColor: "#fef08a",
                    border: "1px solid #facc15",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: "#713f12",
                  }}
                >
                  INFRA · CI/CD · CLOUD
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Sketch Portrait & Sticky Notes */}
          <div
            style={{
              width: "36%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <img
              src={sketchDataUri}
              alt=""
              width={390}
              height={520}
              style={{
                objectFit: "contain",
                marginTop: 18,
              }}
            />

            {/* Top floating sticky note */}
            <div
              style={{
                position: "absolute",
                top: 8,
                left: 6,
                backgroundColor: "#f4c94e",
                padding: "7px 14px",
                fontSize: 16,
                fontWeight: 700,
                color: "#1c1917",
                transform: "rotate(-4deg)",
                boxShadow: "3px 3px 0 rgba(24,24,27,0.12)",
                display: "flex",
              }}
            >
              Code + Cloud
            </div>

            {/* Bottom floating sticky note */}
            <div
              style={{
                position: "absolute",
                bottom: 20,
                right: 0,
                backgroundColor: "#a8dfc1",
                padding: "7px 14px",
                fontSize: 15,
                fontWeight: 700,
                color: "#1c1917",
                transform: "rotate(3deg)",
                boxShadow: "3px 3px 0 rgba(24,24,27,0.12)",
                display: "flex",
              }}
            >
              Ship. Automate. Scale.
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
    }
  );
}

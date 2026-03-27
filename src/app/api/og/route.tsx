import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") || "AlphaGate";
  const subtitle = searchParams.get("subtitle") || "Blockchain · Web3 · AI";

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0c1452 0%, #182a8f 50%, #0f172a 100%)",
        }}
      >
        <div
          style={{
            color: "#06b6d4",
            fontSize: 18,
            marginBottom: 16,
            fontFamily: "sans-serif",
          }}
        >
          {subtitle}
        </div>
        <div
          style={{
            color: "white",
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 900,
            fontFamily: "sans-serif",
          }}
        >
          {title}
        </div>
        <div
          style={{
            color: "white",
            fontSize: 24,
            marginTop: 48,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: "sans-serif",
          }}
        >
          <div
            style={{
              background: "#1a44f5",
              borderRadius: 8,
              padding: "8px 16px",
              fontWeight: 700,
            }}
          >
            α
          </div>
          AlphaGate
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

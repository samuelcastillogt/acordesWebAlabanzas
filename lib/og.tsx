import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared share-card layout: dark indigo with a gold accent. */
export function ogCard({ eyebrow, title, footer, chords }: { eyebrow: string; title: string; footer: string; chords?: string[] }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #1b1630 0%, #2c2152 55%, #4a2f5e 100%)",
          color: "#fbf7ef",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#f2c46d", letterSpacing: 2, textTransform: "uppercase" }}>
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", fontSize: title.length > 34 ? 66 : 84, fontWeight: 700, lineHeight: 1.05 }}>{title}</div>
          {chords?.length ? (
            <div style={{ display: "flex", gap: 16 }}>
              {chords.map((chord, index) => (
                <div
                  key={`${chord}-${index}`}
                  style={{
                    display: "flex",
                    padding: "10px 22px",
                    borderRadius: 14,
                    background: "rgba(242, 196, 109, 0.16)",
                    border: "2px solid rgba(242, 196, 109, 0.6)",
                    fontSize: 40,
                    fontWeight: 700,
                  }}
                >
                  {chord}
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#d8d0ea" }}>
          <span>{footer}</span>
          <span>Acordes de Alabanza</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

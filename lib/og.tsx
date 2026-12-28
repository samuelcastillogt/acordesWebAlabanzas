import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared share-card layout: flat hymnal green. */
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
          background: "#0f4f3b",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#cfe3da" }}>
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", fontSize: title.length > 34 ? 66 : 84, fontWeight: 700, lineHeight: 1.05 }}>{title}</div>
          {chords?.length ? (
            <div style={{ display: "flex" }}>
              {chords.map((chord, index) => (
                <div
                  key={`${chord}-${index}`}
                  style={{
                    display: "flex",
                    padding: "6px 56px 6px 20px",
                    borderLeft: "3px solid #ffffff",
                    fontSize: 44,
                    fontWeight: 700,
                  }}
                >
                  {chord}
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#cfe3da" }}>
          <span>{footer}</span>
          <span>Acordes de Alabanza</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

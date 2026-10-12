import { ogCard, OG_SIZE } from "@/lib/og";

export const alt = "Acordes de alabanzas para guitarra";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    eyebrow: "Cancionero de alabanza",
    title: "Acordes de alabanzas y adoración",
    footer: "Tono original · capo · números Nashville",
    chords: ["G", "D", "Em", "C"],
  });
}

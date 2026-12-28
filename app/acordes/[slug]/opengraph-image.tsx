import { getSong, getSongs } from "@/lib/catalog";
import { keySymbol } from "@/lib/harmony";
import { ogCard, OG_SIZE } from "@/lib/og";

export const alt = "Acordes de la alabanza";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getSongs().map((song) => ({ slug: song.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const song = getSong(slug);
  if (!song) return ogCard({ eyebrow: "Acordes", title: "Alabanza", footer: "" });
  return ogCard({
    eyebrow: `Acordes de ${song.artist.name}`,
    title: song.title,
    footer: `Tono ${keySymbol(song.key)}, original ${song.originalKey}`,
    chords: song.mainProgression.slice(0, 5),
  });
}

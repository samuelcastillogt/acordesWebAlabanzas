import { chordWeaverHref } from "@/lib/chordweaver";

export function ChordWeaverPromo({
  placement,
  song,
  chords,
  title = "¿Qué acorde puede seguir?",
  description = "ChordWeaver te muestra en un mapa armónico qué acordes conectan con el que estás tocando. Arma tu propia progresión, escúchala y expórtala como tablatura.",
  cta = "Abrir ChordWeaver",
}: {
  placement: string;
  song?: string;
  chords?: string[];
  title?: string;
  description?: string;
  cta?: string;
}) {
  return (
    <aside className="chordweaver-promo" aria-label="ChordWeaver">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <a className="primary-button" href={chordWeaverHref({ placement, song, chords })}>
        {cta}
      </a>
    </aside>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ChordWeaverPromo } from "@/components/ChordWeaverPromo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SongList } from "@/components/SongList";
import { getKeys } from "@/lib/catalog";
import { keyLabel, keySymbol, noteName, transposeKey } from "@/lib/harmony";
import { absoluteUrl, fitTitle, truncateDescription } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getKeys().map((group) => ({ slug: group.slug }));
}

function findKey(slug: string) {
  return getKeys().find((group) => group.slug === slug) ?? null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const group = findKey(slug);
  if (!group) return { title: "Tonalidad no encontrada", robots: { index: false } };
  const label = `${keyLabel(group.key)} (${keySymbol(group.key)})`;
  return {
    title: fitTitle([`Alabanzas en ${label}: acordes para guitarra`, `Alabanzas en ${label}: acordes`, `Alabanzas en ${label}`]),
    description: truncateDescription(
      `Alabanzas en ${label}: ${group.songs.map((song) => song.title).join(", ")}. Acordes del tono, capo y progresiones para unir canciones.`,
    ),
    alternates: { canonical: absoluteUrl(`/tonalidades/${group.slug}`) },
  };
}

const MAJOR_DEGREES = [
  { offset: 0, suffix: "", roman: "I" },
  { offset: 2, suffix: "m", roman: "ii" },
  { offset: 4, suffix: "m", roman: "iii" },
  { offset: 5, suffix: "", roman: "IV" },
  { offset: 7, suffix: "", roman: "V" },
  { offset: 9, suffix: "m", roman: "vi" },
  { offset: 11, suffix: "dim", roman: "vii°" },
];
const MINOR_DEGREES = [
  { offset: 0, suffix: "m", roman: "i" },
  { offset: 2, suffix: "dim", roman: "ii°" },
  { offset: 3, suffix: "", roman: "III" },
  { offset: 5, suffix: "m", roman: "iv" },
  { offset: 7, suffix: "", roman: "V" },
  { offset: 8, suffix: "", roman: "VI" },
  { offset: 10, suffix: "", roman: "VII" },
];

export default async function KeyPage({ params }: PageProps) {
  const { slug } = await params;
  const group = findKey(slug);
  if (!group) notFound();

  const degrees = group.key.mode === "major" ? MAJOR_DEGREES : MINOR_DEGREES;
  const neighbours = [5, 7].map((step) => transposeKey(group.key, step));
  const label = `${keyLabel(group.key)} (${keySymbol(group.key)})`;

  return (
    <>
      <SiteHeader variant="compact" />
      <main className="workspace single-column">
        <section className="results-panel" aria-labelledby="key-title">
          <nav className="breadcrumbs" aria-label="Ruta de navegación">
            <Link href="/">Alabanzas</Link>
            <span aria-hidden="true">/</span>
            <Link href="/tonalidades">Tonalidades</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{keyLabel(group.key)}</span>
          </nav>
          <p className="eyebrow">Tonalidad</p>
          <h1 id="key-title">Alabanzas en {label}</h1>
          <p className="section-copy">
            Estas alabanzas comparten tono, así que puedes encadenarlas en el mismo bloque sin
            modular. Abajo tienes los acordes que pertenecen a {keyLabel(group.key)}.
          </p>
          <SongList songs={group.songs} />

          <h2>Acordes de {label}</h2>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  {degrees.map((degree) => (
                    <th scope="col" key={degree.roman}>{degree.roman}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {degrees.map((degree) => (
                    <td className="mono" key={degree.roman}>
                      {noteName(group.key.tonic + degree.offset, group.key)}{degree.suffix}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="section-copy">
            Para pasar a otra canción sin cortar, los tonos más cercanos son{" "}
            {neighbours.map((key) => `${keyLabel(key)} (${keySymbol(key)})`).join(" y ")}: comparten
            casi todos sus acordes con {keyLabel(group.key)}.
          </p>
        </section>
        <ChordWeaverPromo
          placement={`key:${group.slug}`}
          chords={degrees.filter((d) => d.suffix !== "dim").slice(0, 4).map((d) => `${noteName(group.key.tonic + d.offset, group.key)}${d.suffix}`)}
          title={`¿Qué acorde puede seguir en ${keySymbol(group.key)}?`}
          description="Prepara transiciones e intros entre alabanzas: ChordWeaver te muestra qué acordes conectan con el que estás tocando y te deja escucharlos antes de elegir."
        />
      </main>
      <SiteFooter />
    </>
  );
}

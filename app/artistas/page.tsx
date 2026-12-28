import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getArtists } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Artistas de alabanza: acordes por ministerio",
  description:
    "Acordes de alabanzas por artista: Marcos Witt, Jesús Adrián Romero, Hillsong, Bethel Music, Miel San Marcos y más, con tono original y análisis.",
  alternates: { canonical: absoluteUrl("/artistas") },
};

export default function ArtistsPage() {
  const artists = getArtists();
  return (
    <>
      <SiteHeader />
      <main className="workspace single-column">
        <section className="results-panel" aria-labelledby="artists-title">
          <nav className="breadcrumbs" aria-label="Ruta de navegación">
            <Link href="/">Alabanzas</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Artistas</span>
          </nav>
          <h1 id="artists-title">Artistas de alabanza y adoración</h1>
          <p className="section-copy">
            Ministerios, bandas y compositores cuyas canciones se cantan cada domingo en iglesias de
            habla hispana.
          </p>
          <ul className="index-list">
            {artists.map((artist) => (
              <li key={artist.slug}>
                <h2>
                  <Link href={artist.route}>{artist.name}</Link>
                  <small>{artist.country}</small>
                </h2>
                <p>{artist.songs.map((song) => song.title).join(", ")}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

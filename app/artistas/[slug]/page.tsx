import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ChordWeaverPromo } from "@/components/ChordWeaverPromo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SongList } from "@/components/SongList";
import { getArtist, getArtists } from "@/lib/catalog";
import { absoluteUrl, fitTitle, jsonLdScript, truncateDescription } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getArtists().map((artist) => ({ slug: artist.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) return { title: "Artista no encontrado", robots: { index: false } };
  return {
    title: fitTitle([`Acordes de ${artist.name}: alabanzas para guitarra`, `Acordes de ${artist.name}: alabanzas`, `Acordes de ${artist.name}`]),
    description: truncateDescription(
      `Acordes de ${artist.name} para guitarra: ${artist.songs.map((song) => song.title).join(", ")}. Tono original, capo y análisis armónico.`,
    ),
    alternates: { canonical: absoluteUrl(artist.route) },
  };
}

export default async function ArtistPage({ params }: PageProps) {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) notFound();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "MusicGroup",
      name: artist.name,
      url: absoluteUrl(artist.route),
      genre: "Música cristiana",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Alabanzas", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Artistas", item: absoluteUrl("/artistas") },
        { "@type": "ListItem", position: 3, name: artist.name, item: absoluteUrl(artist.route) },
      ],
    },
  ];

  return (
    <>
      <SiteHeader variant="compact" />
      <main className="workspace single-column">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
        <section className="results-panel" aria-labelledby="artist-title">
          <nav className="breadcrumbs" aria-label="Ruta de navegación">
            <Link href="/">Alabanzas</Link>
            <span aria-hidden="true">/</span>
            <Link href="/artistas">Artistas</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{artist.name}</span>
          </nav>
          <p className="eyebrow">{artist.country}</p>
          <h1 id="artist-title">Acordes de {artist.name}</h1>
          <p className="section-copy">{artist.about}</p>
          <SongList songs={artist.songs} showArtist={false} />
        </section>
        <ChordWeaverPromo placement={`artist:${artist.slug}`} />
      </main>
      <SiteFooter />
    </>
  );
}

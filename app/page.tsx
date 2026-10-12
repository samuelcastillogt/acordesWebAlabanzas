import type { Metadata } from "next";
import Link from "next/link";

import { ChordWeaverPromo } from "@/components/ChordWeaverPromo";
import { SearchPanel } from "@/components/SearchPanel";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SongList } from "@/components/SongList";
import { getArtists, getKeys, getSongs, getThemes, searchSongs, THEME_LABELS, type Theme } from "@/lib/catalog";
import { keyLabel, keySymbol } from "@/lib/harmony";
import { SITE_NAME, SITE_TAGLINE, absoluteUrl, jsonLdScript } from "@/lib/seo";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = (await searchParams) ?? {};
  const isFiltered = Boolean(firstParam(params.q) || firstParam(params.tema));

  return {
    title: { absolute: `Acordes de alabanzas para guitarra | ${SITE_NAME}` },
    description:
      `Acordes de ${getSongs().length} alabanzas por sección: La bondad de Dios, Océanos, Renuévame, himnos y más. Con tono original, capo, números Nashville y análisis.`,
    alternates: { canonical: absoluteUrl("/") },
    // Search and filter results duplicate the catalog.
    robots: isFiltered ? { index: false, follow: true } : undefined,
  };
}

const HOME_FAQ = [
  {
    question: "¿Cómo cambio el tono de una alabanza?",
    answer:
      "En cada canción usa los botones + y − del lector: todos los acordes se transportan medio tono a la vez y el diagrama de cada acorde se actualiza. También encontrarás la progresión principal ya escrita en los tonos más usados.",
  },
  {
    question: "¿Dónde pongo el capo para tocar una alabanza en el tono original?",
    answer:
      "Cada página incluye una tabla de capo: indica en qué traste ponerlo y con qué formas tocar para sonar en el tono de la partitura usando acordes abiertos, sin cejilla.",
  },
  {
    question: "¿Qué son los números Nashville?",
    answer:
      "Es una forma de escribir los acordes según su grado en la escala (1, 4, 5, 6m…). Así el equipo de alabanza puede tocar la misma canción en cualquier tono sin reescribir la partitura.",
  },
  {
    question: "¿Por qué no publican las letras?",
    answer:
      "Las letras pertenecen a sus autores y editoriales. Publicamos acordes, estructura y análisis propio para ensayar; para proyectar letras en la iglesia recomendamos usar una licencia como CCLI.",
  },
];

export default async function HomePage({ searchParams }: PageProps) {
  const params = (await searchParams) ?? {};
  const query = firstParam(params.q);
  const activeTheme = firstParam(params.tema);
  const allSongs = getSongs();
  const songs = query || activeTheme ? searchSongs(query, activeTheme) : allSongs;
  const themes = getThemes().map(({ theme, songs }) => ({ theme, count: songs.length }));
  const keys = getKeys();
  const artists = getArtists();
  const isFiltered = Boolean(query || activeTheme);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      description: SITE_TAGLINE,
      url: absoluteUrl("/"),
      inLanguage: "es",
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${absoluteUrl("/")}?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Acordes de alabanzas",
      itemListElement: allSongs.map((song, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(song.route),
        name: song.title,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: HOME_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <>
      <SiteHeader>
        <dl className="hero-stats">
          <div><dt>Alabanzas</dt><dd>{allSongs.length}</dd></div>
          <div><dt>Artistas</dt><dd>{artists.length}</dd></div>
          <div><dt>Tonalidades</dt><dd>{keys.length}</dd></div>
        </dl>
      </SiteHeader>
      <main className="workspace">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
        <section className="catalog-layout" id="alabanzas" aria-label="Cancionero de alabanzas">
          <SearchPanel themes={themes} query={query} activeTheme={activeTheme} />
          <section className="results-panel" aria-labelledby="results-title">
            <p className="eyebrow">
              {isFiltered
                ? `${songs.length} ${songs.length === 1 ? "resultado" : "resultados"}`
                : "Todas las alabanzas"}
            </p>
            <h2 id="results-title">
              {query
                ? `Alabanzas que coinciden con “${query}”`
                : activeTheme
                  ? `Alabanzas de ${THEME_LABELS[activeTheme as Theme] ?? "este tema"}`
                  : "Elige una alabanza"}
            </h2>
            <p className="section-copy">
              Cada alabanza tiene sus acordes por sección (intro, verso, coro y puente), el tono
              original, dónde poner el capo y qué función cumple cada acorde. Toca un acorde para ver
              su diagrama.
            </p>
            <SongList songs={songs} />
          </section>
        </section>

        <section className="hub-grid" aria-label="Explorar el cancionero">
          <article className="hub-card">
            <p className="eyebrow">Por tonalidad</p>
            <h2>Alabanzas en el mismo tono</h2>
            <p>Arma un bloque de adoración sin cambiar de tono entre canciones.</p>
            <ul className="chip-links">
              {keys.map((group) => (
                <li key={group.slug}>
                  <Link href={`/tonalidades/${group.slug}`}>
                    {keyLabel(group.key)} <small>({keySymbol(group.key)}) · {group.songs.length}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </article>
          <article className="hub-card">
            <p className="eyebrow">Por artista</p>
            <h2>Ministerios y compositores</h2>
            <p>Las alabanzas de cada artista, con sus tonos y progresiones.</p>
            <ul className="chip-links">
              {artists.map((artist) => (
                <li key={artist.slug}>
                  <Link href={artist.route}>
                    {artist.name} <small>· {artist.songs.length}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </article>
          <article className="hub-card accent">
            <p className="eyebrow">Para directores</p>
            <h2>Ministerio de alabanza</h2>
            <p>
              Cómo elegir el tono para la congregación, armar el repertorio del domingo y ensayar con
              números Nashville.
            </p>
            <Link className="secondary-button" href="/ministerio-de-alabanza">
              Leer la guía
            </Link>
          </article>
        </section>

        <ChordWeaverPromo
          placement="home"
          title="Entiende por qué suenan así tus alabanzas"
          description="ChordWeaver analiza cualquier progresión: te dice la tonalidad, la función de cada acorde y qué puede seguir. Ideal para preparar intros, transiciones entre canciones y momentos espontáneos."
        />

        <section className="faq" aria-labelledby="home-faq-title">
          <h2 id="home-faq-title">Preguntas frecuentes</h2>
          {HOME_FAQ.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function firstParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

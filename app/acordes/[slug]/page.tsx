import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Waypoints } from "lucide-react";

import { ChordWeaverPromo } from "@/components/ChordWeaverPromo";
import { HarmonyAnalysis, getSongInsights, type SongInsights } from "@/components/HarmonyAnalysis";
import { SheetReader } from "@/components/SheetReader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SongList } from "@/components/SongList";
import { getRelatedSongs, getSong, getSongs, type Song } from "@/lib/catalog";
import { chordWeaverHref } from "@/lib/chordweaver";
import { keyLabel, keySlug, keySymbol } from "@/lib/harmony";
import { SITE_NAME, absoluteUrl, fitTitle, jsonLdScript, truncateDescription } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getSongs().map((song) => ({ slug: song.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const song = getSong(slug);
  if (!song) return { title: "Alabanza no encontrada", robots: { index: false, follow: false } };

  const description = truncateDescription(
    `Acordes de ${song.title} (${song.artist.name}) para guitarra en ${keySymbol(song.key)}: ` +
      `${song.sections.map((section) => section.label.toLowerCase()).filter((v, i, a) => a.indexOf(v) === i).join(", ")}. ` +
      `Tono original ${song.originalKey}, capo y análisis armónico.`,
  );
  const title = fitTitle([
    `${song.title} – acordes de ${song.artist.name}`,
    `${song.title}: acordes (${song.artist.name})`,
    `${song.title}: acordes para guitarra`,
    `${song.title} acordes`,
  ]);
  const plainTitle = typeof title === "string" ? title : title.absolute;

  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(song.route) },
    openGraph: {
      title: `${song.title} – Acordes (${keySymbol(song.key)})`,
      description,
      type: "article",
      url: absoluteUrl(song.route),
      siteName: SITE_NAME,
      locale: "es_419",
    },
    twitter: { card: "summary_large_image", title: plainTitle, description },
  };
}

function faqFor(song: Song, insights: SongInsights): { question: string; answer: string }[] {
  const faq = [
    {
      question: `¿En qué tono está ${song.title}?`,
      answer:
        song.original.tonic === song.key.tonic
          ? `La grabación más conocida de ${song.artist.name} está en ${keyLabel(song.original)} (${song.originalKey}), el mismo tono de esta partitura.`
          : `La grabación más conocida de ${song.artist.name} está en ${keyLabel(song.original)} (${song.originalKey}). Esta partitura está en ${keyLabel(song.key)} (${keySymbol(song.key)}), un tono más cómodo para guitarra; con el transpositor puedes volver al original.`,
    },
    {
      question: `¿Qué acordes lleva ${song.title}?`,
      answer: `En ${keySymbol(song.key)} usa ${song.chords.length} acordes: ${song.chords.join(", ")}. La progresión del ${song.mainSectionLabel.toLowerCase()} es ${song.mainProgression.join(" – ")}.`,
    },
  ];
  if (insights.easiestCapo) {
    faq.push({
      question: `¿Cómo tocar ${song.title} con capo?`,
      answer: `Pon el capo en el traste ${insights.easiestCapo.capo} y toca con formas de ${insights.easiestCapo.shapeKey}: suena en ${keySymbol(song.key)} y ${insights.easiestCapo.barre === 0 ? "no necesitas ningún acorde con cejilla" : `solo necesitas ${insights.easiestCapo.barre} acorde(s) con cejilla`}.`,
    });
  } else if (insights.barreChords.length === 0) {
    faq.push({
      question: `¿${song.title} es fácil de tocar en guitarra?`,
      answer: `Sí. En ${keySymbol(song.key)} todos los acordes se tocan en posición abierta, sin cejilla.`,
    });
  }
  faq.push({
    question: `¿Por qué no aparece la letra de ${song.title}?`,
    answer:
      "La letra pertenece a sus autores y editoriales. Aquí encontrarás los acordes, la estructura y el análisis armónico para ensayar; para proyectar la letra en la iglesia usa una licencia como CCLI.",
  });
  return faq;
}

export default async function SongPage({ params }: PageProps) {
  const { slug } = await params;
  const song = getSong(slug);
  if (!song) notFound();

  const insights = getSongInsights(song);
  const related = getRelatedSongs(song);
  const faq = faqFor(song, insights);
  const songId = song.slug;
  const keyRoute = `/tonalidades/${keySlug(song.key)}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "MusicComposition",
      name: song.title,
      ...(song.originalTitle ? { alternateName: song.originalTitle } : {}),
      url: absoluteUrl(song.route),
      musicalKey: keyLabel(song.original),
      ...(song.year ? { dateCreated: String(song.year) } : {}),
      ...(song.writers.length
        ? { composer: song.writers.map((name) => ({ "@type": "Person", name })) }
        : {}),
      genre: "Música cristiana",
      inLanguage: "es",
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Alabanzas", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: song.artist.name, item: absoluteUrl(`/artistas/${song.artistSlug}`) },
        { "@type": "ListItem", position: 3, name: song.title, item: absoluteUrl(song.route) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <>
      <SiteHeader variant="compact" />
      <main className="workspace single-column">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
        <article className="song-detail">
          <nav className="breadcrumbs" aria-label="Ruta de navegación">
            <Link href="/">Alabanzas</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/artistas/${song.artistSlug}`}>{song.artist.name}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{song.title}</span>
          </nav>

          <header className="detail-hero">
            <p className="eyebrow">Acordes · {song.artist.name}</p>
            <h1>{song.title}: acordes para guitarra</h1>
            {song.originalTitle ? (
              <p className="original-title">Versión en español de “{song.originalTitle}”</p>
            ) : null}
            <dl className="song-facts">
              <div>
                <dt>Tono</dt>
                <dd><Link href={keyRoute}>{keySymbol(song.key)}</Link></dd>
              </div>
              <div>
                <dt>Tono original</dt>
                <dd>{song.originalKey}</dd>
              </div>
              <div>
                <dt>Compás</dt>
                <dd>{song.timeSignature}</dd>
              </div>
              {song.bpm ? (
                <div>
                  <dt>Tempo</dt>
                  <dd>{song.bpm} BPM</dd>
                </div>
              ) : null}
              <div>
                <dt>Dificultad</dt>
                <dd>{insights.difficulty}</dd>
              </div>
              {insights.easiestCapo ? (
                <div>
                  <dt>Capo fácil</dt>
                  <dd>Traste {insights.easiestCapo.capo} ({insights.easiestCapo.shapeKey})</dd>
                </div>
              ) : null}
            </dl>
            <p>{song.about}</p>
            <a
              className="primary-button why-button"
              href={chordWeaverHref({ placement: "song-hero", song: songId, chords: song.mainSequence })}
            >
              <Waypoints aria-hidden="true" />
              ¿Por qué suena así?
            </a>
          </header>

          <SheetReader sections={song.sections} chords={song.chords} baseKey={keySymbol(song.key)} />
          <p className="lyrics-note">
            Mostramos los acordes y la estructura, no la letra: pertenece a sus autores. Arreglo de
            referencia para equipos de alabanza; puede diferir en detalles de la grabación.{" "}
            <Link href="/retiro-de-contenido">Reportar un error o solicitar retiro</Link>.
          </p>

          <section className="tips" aria-labelledby="tips-title">
            <h2 id="tips-title">Consejos para el equipo de alabanza</h2>
            <ul>
              {song.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>

          <HarmonyAnalysis song={song} insights={insights} />

          <ChordWeaverPromo
            placement="song"
            song={songId}
            chords={song.mainSequence}
            title={`Explora la armonía de ${song.title} en ChordWeaver`}
            description="Pega estos acordes en ChordWeaver: escucha la progresión, mira qué acordes pueden sustituir a cada uno y descubre qué puede seguir para arreglos, intros y espontáneos."
            cta="¿Por qué suena así?"
          />

          <section className="faq" aria-labelledby="faq-title">
            <h2 id="faq-title">Preguntas frecuentes</h2>
            {faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>

          <section aria-labelledby="related-title">
            <h2 id="related-title">Más alabanzas para tu repertorio</h2>
            <SongList songs={related} />
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}

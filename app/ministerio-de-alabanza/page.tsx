import type { Metadata } from "next";
import Link from "next/link";

import { ChordWeaverPromo } from "@/components/ChordWeaverPromo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SongList } from "@/components/SongList";
import { getKeys, getSongs } from "@/lib/catalog";
import { chordWeaverHref } from "@/lib/chordweaver";
import { keyLabel, keySymbol } from "@/lib/harmony";
import { absoluteUrl, jsonLdScript } from "@/lib/seo";

const TITLE = "Ministerio de alabanza: guía para directores y músicos";
const DESCRIPTION =
  "Cómo elegir el tono para la congregación, armar el repertorio del domingo, unir alabanzas sin cortes y ensayar con números Nashville.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/ministerio-de-alabanza") },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: absoluteUrl("/ministerio-de-alabanza") },
};

const FAQ = [
  {
    question: "¿Cuántas alabanzas se cantan en un servicio?",
    answer:
      "Lo más común son entre 4 y 6 canciones en 20 a 30 minutos: una o dos de júbilo para abrir, dos o tres de adoración y, si hay ministración, una canción que pueda repetirse libremente.",
  },
  {
    question: "¿Cómo sé en qué tono cantar una alabanza?",
    answer:
      "Busca que la nota más alta de la melodía quede cómoda para la congregación (normalmente no más arriba de Re o Mi agudo). Si quien dirige es varón, suele bajar 2 a 4 semitonos respecto a la grabación femenina, y al revés.",
  },
  {
    question: "¿Qué es el sistema de números Nashville?",
    answer:
      "Escribe cada acorde como su grado en la escala: en Sol, G es 1, C es 4, D es 5 y Em es 6m. Si cambia el tono, la hoja sigue sirviendo: solo cambia qué acorde corresponde a cada número.",
  },
  {
    question: "¿Necesitamos licencia para proyectar letras?",
    answer:
      "Sí. Las letras tienen derechos de autor; las iglesias suelen cubrir la proyección y las copias con una licencia como CCLI. Los acordes y el análisis de este sitio sirven para ensayar.",
  },
];

export default function MinistryPage() {
  const songs = getSongs();
  const keys = getKeys().slice(0, 4);
  const easyStarters = songs.filter((song) => song.chords.length <= 6).slice(0, 6);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      inLanguage: "es",
      url: absoluteUrl("/ministerio-de-alabanza"),
      dateModified: "2026-10-12",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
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
        <article className="song-detail guide">
          <nav className="breadcrumbs" aria-label="Ruta de navegación">
            <Link href="/">Alabanzas</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Ministerio de alabanza</span>
          </nav>
          <header className="detail-hero">
            <p className="eyebrow">Para directores y músicos</p>
            <h1>Ministerio de alabanza: guía práctica</h1>
            <p>
              Lo que todo equipo de alabanza necesita resolver cada semana: qué cantar, en qué tono,
              cómo unir las canciones y cómo ensayar para que el domingo la música ayude a la
              congregación a adorar.
            </p>
          </header>

          <section>
            <h2>1. Elige el tono pensando en la congregación</h2>
            <p>
              El tono de la grabación casi nunca es el mejor para tu iglesia: los cantantes
              profesionales llegan más alto que una congregación. Una regla útil es que la nota más
              alta del coro quede alrededor de Re o Mi. En cada alabanza del cancionero encontrarás el
              tono original, la progresión principal en los tonos más usados y un transpositor para
              probar en el ensayo.
            </p>
            <p>
              Si quien dirige es varón y la grabación es de una mujer (o al revés), prueba primero a
              bajar o subir entre 2 y 5 semitonos.
            </p>
          </section>

          <section>
            <h2>2. Usa el capo a tu favor</h2>
            <p>
              El capo permite tocar en tonos difíciles (Si♭, La♭, Mi♭) con formas abiertas de Sol, Re
              o Do. Cada página incluye una tabla de capo con las posiciones posibles y los acordes que
              tocarías en cada una. Dos guitarras con capo en posiciones distintas, por ejemplo una
              con formas de Sol y otra de Re, suenan más llenas que dos guitarras iguales.
            </p>
          </section>

          <section>
            <h2>3. Arma el repertorio por bloques de tono</h2>
            <p>
              Las transiciones más naturales ocurren entre canciones en el mismo tono o en tonos
              vecinos (a una quinta de distancia). Por eso agrupamos las alabanzas por tonalidad:
            </p>
            <ul className="chip-links">
              {keys.map((group) => (
                <li key={group.slug}>
                  <Link href={`/tonalidades/${group.slug}`}>
                    {keyLabel(group.key)} ({keySymbol(group.key)}) <small>· {group.songs.length}</small>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/tonalidades">Todas las tonalidades</Link>
              </li>
            </ul>
            <p>
              Un orden que funciona: abre con una o dos canciones de júbilo, baja a dos o tres de
              adoración y termina con una canción que pueda repetirse mientras se ora o se ministra.
            </p>
          </section>

          <section>
            <h2>4. Ensaya con números, no con acordes</h2>
            <p>
              El sistema Nashville escribe la progresión como grados: 1 – 5 – 6m – 4. Cuando el
              equipo piensa en números, cambiar de tono el mismo domingo deja de ser un problema y es
              más fácil memorizar canciones, porque muchas comparten la misma progresión. Todas las
              alabanzas del cancionero incluyen su estructura en números.
            </p>
          </section>

          <section>
            <h2>5. Prepara intros, transiciones y momentos espontáneos</h2>
            <p>
              Entre canción y canción, sostener el acorde de tónica o un pad evita silencios
              incómodos. Para los momentos espontáneos, conviene saber qué acordes pueden seguir al
              que estás tocando sin salirte del tono. Eso es justo lo que muestra{" "}
              <a href={chordWeaverHref({ placement: "ministerio-texto" })}>ChordWeaver</a>: escribes
              la progresión y te sugiere acordes, los escuchas y armas tu transición.
            </p>
          </section>

          <section>
            <h2>Alabanzas fáciles para un equipo que empieza</h2>
            <p>Pocas cuerdas pisadas, pocos acordes y progresiones que se aprenden en un ensayo:</p>
            <SongList songs={easyStarters} />
          </section>

          <ChordWeaverPromo
            placement="ministerio"
            title="Prepara el repertorio con ChordWeaver"
            description="Analiza cada alabanza, cambia el tono y mira qué formas tocar con capo, guarda las progresiones del equipo y prepara las transiciones entre canciones antes del ensayo."
            cta="Probar ChordWeaver gratis"
          />

          <section className="faq" aria-labelledby="faq-title">
            <h2 id="faq-title">Preguntas frecuentes del ministerio de alabanza</h2>
            {FAQ.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}

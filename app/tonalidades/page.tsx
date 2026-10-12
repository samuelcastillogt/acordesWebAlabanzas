import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getKeys } from "@/lib/catalog";
import { keyLabel, keySymbol } from "@/lib/harmony";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Alabanzas por tonalidad para guitarra",
  description:
    "Alabanzas agrupadas por tono (Sol, Re, La, Do, Mi…) para armar bloques de adoración sin cambiar de tonalidad. Con acordes, capo y análisis.",
  alternates: { canonical: absoluteUrl("/tonalidades") },
};

export default function KeysPage() {
  const keys = getKeys();
  return (
    <>
      <SiteHeader variant="compact" />
      <main className="workspace single-column">
        <section className="results-panel" aria-labelledby="keys-title">
          <nav className="breadcrumbs" aria-label="Ruta de navegación">
            <Link href="/">Alabanzas</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Tonalidades</span>
          </nav>
          <p className="eyebrow">Tonalidades</p>
          <h1 id="keys-title">Alabanzas por tonalidad</h1>
          <p className="section-copy">
            Encadenar canciones en el mismo tono (o en tonos vecinos) hace que el tiempo de adoración
            fluya sin cortes. Elige un tono y encuentra las alabanzas que puedes unir.
          </p>
          <ul className="artist-grid">
            {keys.map((group) => (
              <li key={group.slug}>
                <Link className="hub-card link-card" href={`/tonalidades/${group.slug}`}>
                  <p className="eyebrow">{group.songs.length} {group.songs.length === 1 ? "alabanza" : "alabanzas"}</p>
                  <h2>{keyLabel(group.key)} ({keySymbol(group.key)})</h2>
                  <p>{group.songs.map((song) => song.title).join(" · ")}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

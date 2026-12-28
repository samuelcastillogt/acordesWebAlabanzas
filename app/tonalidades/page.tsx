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
      <SiteHeader />
      <main className="workspace single-column">
        <section className="results-panel" aria-labelledby="keys-title">
          <nav className="breadcrumbs" aria-label="Ruta de navegación">
            <Link href="/">Alabanzas</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Tonalidades</span>
          </nav>
          <h1 id="keys-title">Alabanzas por tonalidad</h1>
          <p className="section-copy">
            Las canciones en el mismo tono, o en tonos vecinos, se pueden encadenar sin cortar la música
            entre una y otra.
          </p>
          <ul className="index-list">
            {keys.map((group) => (
              <li key={group.slug}>
                <h2>
                  <Link href={`/tonalidades/${group.slug}`}>
                    {keyLabel(group.key)} ({keySymbol(group.key)})
                  </Link>
                  <small>{group.songs.length} {group.songs.length === 1 ? "alabanza" : "alabanzas"}</small>
                </h2>
                <p>{group.songs.map((song) => song.title).join(", ")}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

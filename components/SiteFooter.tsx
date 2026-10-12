import Link from "next/link";

import { chordWeaverHref } from "@/lib/chordweaver";
import { SITE_NAME } from "@/lib/seo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <strong>{SITE_NAME}</strong>
        <p>
          Acordes, estructura y análisis armónico para equipos de alabanza. No publicamos letras:
          pertenecen a sus autores y editoriales. Los diagramas de acordes usan datos de chords-db (MIT).
        </p>
      </div>
      <nav aria-label="Pie de página">
        <Link href="/#alabanzas">Alabanzas</Link>
        <Link href="/artistas">Artistas</Link>
        <Link href="/tonalidades">Tonalidades</Link>
        <Link href="/ministerio-de-alabanza">Ministerio de alabanza</Link>
        <a href={chordWeaverHref({ placement: "footer" })}>ChordWeaver</a>
        <Link href="/retiro-de-contenido">Retiro de contenido</Link>
      </nav>
    </footer>
  );
}

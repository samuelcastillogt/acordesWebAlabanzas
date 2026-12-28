import Link from "next/link";

import { chordWeaverHref } from "@/lib/chordweaver";
import { SITE_NAME } from "@/lib/seo";

export function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="topbar" aria-label="Principal">
        <Link className="brand" href="/">{SITE_NAME}</Link>
        <div className="nav-links">
          <Link href="/#alabanzas">Alabanzas</Link>
          <Link href="/tonalidades">Tonalidades</Link>
          <Link href="/artistas">Artistas</Link>
          <Link href="/ministerio-de-alabanza">Ministerio</Link>
          <a href={chordWeaverHref({ placement: "nav" })}>ChordWeaver</a>
        </div>
      </nav>
    </header>
  );
}

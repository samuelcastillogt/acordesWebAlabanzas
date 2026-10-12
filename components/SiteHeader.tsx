import Link from "next/link";
import { Music2, Users, Waypoints } from "lucide-react";

import { chordWeaverHref } from "@/lib/chordweaver";
import { SITE_NAME } from "@/lib/seo";

type SiteHeaderProps = {
  /** "compact" drops the hero so pages with their own h1 start with the content. */
  variant?: "hero" | "compact";
  eyebrow?: string;
  title?: string;
  description?: string;
  children?: React.ReactNode;
};

export function SiteHeader({
  variant = "hero",
  eyebrow = "Cancionero de alabanza para guitarra",
  title = "Acordes de alabanzas y adoración",
  description = "Los acordes de las alabanzas que más se cantan en la iglesia, por sección, con el tono original, dónde poner el capo y qué función cumple cada acorde.",
  children,
}: SiteHeaderProps = {}) {
  const nav = (
    <nav className="topbar" aria-label="Principal">
      <Link className="brand" href="/">
        <Music2 aria-hidden="true" />
        <span>{SITE_NAME}</span>
      </Link>
      <div className="nav-links">
        <Link href="/#alabanzas">Alabanzas</Link>
        <Link href="/tonalidades">Tonalidades</Link>
        <Link href="/ministerio-de-alabanza">
          <Users aria-hidden="true" />
          Ministerio
        </Link>
        <a className="nav-chordweaver" href={chordWeaverHref({ placement: "nav" })}>
          <Waypoints aria-hidden="true" />
          ChordWeaver
        </a>
      </div>
    </nav>
  );

  if (variant === "compact") {
    return <header className="site-header compact">{nav}</header>;
  }

  return (
    <header className="site-header">
      <div className="header-glow" aria-hidden="true" />
      {nav}
      <div className="hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </div>
    </header>
  );
}

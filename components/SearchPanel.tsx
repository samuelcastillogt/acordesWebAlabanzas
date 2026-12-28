import Link from "next/link";

import { THEME_LABELS, type Theme } from "@/lib/catalog";

export function SearchPanel({
  themes,
  query,
  activeTheme,
}: {
  themes: { theme: Theme; count: number }[];
  query: string;
  activeTheme: string;
}) {
  const themeHref = (theme?: string) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (theme) params.set("tema", theme);
    const search = params.toString();
    return search ? `/?${search}#alabanzas` : "/#alabanzas";
  };

  return (
    <div className="filters-panel">
      <form className="search-form" role="search" action="/#alabanzas">
        <label htmlFor="song-search">Busca una alabanza</label>
        <div className="search-row">
          <input
            id="song-search"
            name="q"
            type="search"
            placeholder="Ej.: bondad, Marcos Witt, océanos…"
            defaultValue={query}
            autoComplete="off"
          />
          {activeTheme ? <input type="hidden" name="tema" value={activeTheme} /> : null}
          {query || activeTheme ? (
            <Link className="clear-link" href="/#alabanzas">Limpiar</Link>
          ) : null}
          <button className="primary-button" type="submit">
            Buscar
          </button>
        </div>
      </form>

      <nav className="theme-filter" aria-label="Filtrar por tema">
        <Link href={themeHref()} aria-current={!activeTheme ? "true" : undefined}>Todas</Link>
        {themes.map(({ theme, count }) => (
          <Link
            href={themeHref(theme)}
            key={theme}
            rel="nofollow"
            aria-current={activeTheme === theme ? "true" : undefined}
          >
            {THEME_LABELS[theme]} <small>{count}</small>
          </Link>
        ))}
      </nav>
    </div>
  );
}

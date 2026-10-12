import Link from "next/link";
import { Search, X } from "lucide-react";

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
    <aside className="filters-panel" aria-labelledby="filters-title">
      <form className="search-form" role="search" action="/#alabanzas">
        <label htmlFor="song-search">Busca una alabanza</label>
        <div className="search-row">
          <Search aria-hidden="true" />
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
            <Link className="icon-button" href="/#alabanzas" aria-label="Limpiar búsqueda">
              <X aria-hidden="true" />
            </Link>
          ) : null}
          <button className="primary-button" type="submit">
            <Search aria-hidden="true" />
            <span>Buscar</span>
          </button>
        </div>
      </form>

      <div className="artist-tabs">
        <h2 id="filters-title">Temas</h2>
        <Link className={!activeTheme ? "artist-tab active" : "artist-tab"} href={themeHref()}>
          <span>Todas</span>
        </Link>
        {themes.map(({ theme, count }) => (
          <Link
            className={activeTheme === theme ? "artist-tab active" : "artist-tab"}
            href={themeHref(theme)}
            key={theme}
            rel="nofollow"
          >
            <span>{THEME_LABELS[theme]}</span>
            <strong>{count}</strong>
          </Link>
        ))}
      </div>
    </aside>
  );
}

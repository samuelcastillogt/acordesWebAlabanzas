import Link from "next/link";
import { ChevronRight } from "lucide-react";

import type { Song } from "@/lib/catalog";
import { keySymbol } from "@/lib/harmony";

export function SongList({ songs, showArtist = true }: { songs: Song[]; showArtist?: boolean }) {
  if (!songs.length) {
    return (
      <div className="empty-state" role="status">
        <h2>Sin resultados</h2>
        <p>Prueba con otra palabra del título, el nombre del artista o quita el filtro de tema.</p>
      </div>
    );
  }

  return (
    <ul className="song-list">
      {songs.map((song) => (
        <li key={song.slug}>
          <Link className="song-row" href={song.route}>
            <span className="song-main">
              <strong>{song.title}</strong>
              {showArtist ? <small>{song.artist.name}</small> : null}
            </span>
            <span className="song-meta">
              <span className="key-badge" title="Tono de la partitura">{keySymbol(song.key)}</span>
              <span className="song-progression">{song.mainProgression.slice(0, 4).join(" · ")}</span>
            </span>
            <ChevronRight aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

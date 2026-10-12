import { ARTISTS, SONGS } from "@/data";
import { keySlug, parseKey, type MusicKey } from "@/lib/harmony";
import { parseChord } from "@/lib/notation";

export type Theme = "adoracion" | "jubilo" | "himno" | "gratitud" | "espiritu-santo" | "santa-cena" | "fe";

export type SongSection = {
  label: string;
  chords: string[];
  /** How many times the progression is played in a typical arrangement. */
  repeat?: number;
};

export type SongEntry = {
  slug: string;
  title: string;
  originalTitle: string | null;
  artistSlug: string;
  writers: string[];
  year: number | null;
  /** Key of the best-known recording, American notation ("Ab", "Em"). */
  originalKey: string;
  /** Key the chart is written in. */
  chartKey: string;
  timeSignature: "4/4" | "3/4" | "6/8";
  bpm: number | null;
  sections: SongSection[];
  themes: Theme[];
  /** Editorial description of the song's musical character. Never lyrics. */
  about: string;
  /** Practical advice for worship teams. */
  tips: string[];
  /** Day the chart was published or last reviewed (ISO). */
  updatedAt: string;
};

export type Artist = {
  slug: string;
  name: string;
  country: string;
  about: string;
};

export type Song = SongEntry & {
  route: string;
  artist: Artist;
  key: MusicKey;
  original: MusicKey;
  chords: string[];
  /** Distinct chords of the main section (chorus), in order of appearance. */
  mainProgression: string[];
  /** First bars of the main section in playing order, for transposition tables and deep links. */
  mainSequence: string[];
  mainSectionLabel: string;
  tempo: "lenta" | "media" | "rápida" | null;
  searchableText: string;
};

export const THEME_LABELS: Record<Theme, string> = {
  adoracion: "Adoración",
  jubilo: "Júbilo",
  himno: "Himno clásico",
  gratitud: "Gratitud",
  "espiritu-santo": "Espíritu Santo",
  "santa-cena": "Santa Cena",
  fe: "Fe y confianza",
};

export function normalizeSearch(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

function uniqueChords(sections: SongSection[]): string[] {
  const seen = new Set<string>();
  for (const section of sections) for (const chord of section.chords) if (parseChord(chord)) seen.add(chord);
  return [...seen];
}

function mainSection(sections: SongSection[]): SongSection {
  return (
    sections.find((section) => /^coro/i.test(section.label)) ??
    sections.find((section) => /^verso/i.test(section.label)) ??
    sections[0]
  );
}

function tempoOf(bpm: number | null): Song["tempo"] {
  if (!bpm) return null;
  if (bpm < 80) return "lenta";
  if (bpm < 115) return "media";
  return "rápida";
}

const artistsBySlug = new Map(ARTISTS.map((artist) => [artist.slug, artist]));

// Fail the build on bad data instead of publishing a broken chart.
{
  const slugs = new Set<string>();
  for (const entry of SONGS) {
    if (slugs.has(entry.slug)) throw new Error(`Duplicate song slug: ${entry.slug}`);
    slugs.add(entry.slug);
    for (const section of entry.sections) {
      for (const chord of section.chords) {
        if (!parseChord(chord)) throw new Error(`Unparseable chord "${chord}" in ${entry.slug}`);
      }
    }
  }
}

const songs: Song[] = SONGS.map((entry) => {
  const artist = artistsBySlug.get(entry.artistSlug);
  if (!artist) throw new Error(`Unknown artist ${entry.artistSlug} in ${entry.slug}`);
  const main = mainSection(entry.sections);
  return {
    ...entry,
    route: `/acordes/${entry.slug}`,
    artist,
    key: parseKey(entry.chartKey),
    original: parseKey(entry.originalKey),
    chords: uniqueChords(entry.sections),
    mainProgression: [...new Set(main.chords)],
    mainSequence: main.chords.filter((chord, index) => chord !== main.chords[index - 1]).slice(0, 8),
    mainSectionLabel: main.label,
    tempo: tempoOf(entry.bpm),
    searchableText: normalizeSearch(
      [entry.title, entry.originalTitle ?? "", artist.name, ...entry.writers, ...entry.themes.map((t) => THEME_LABELS[t])].join(" "),
    ),
  };
}).sort((a, b) => a.title.localeCompare(b.title, "es"));

export function getSongs(): Song[] {
  return songs;
}

export function getSong(slug: string): Song | null {
  return songs.find((song) => song.slug === slug) ?? null;
}

export function getArtists(): (Artist & { route: string; songs: Song[] })[] {
  return ARTISTS.map((artist) => ({
    ...artist,
    route: `/artistas/${artist.slug}`,
    songs: songs.filter((song) => song.artistSlug === artist.slug),
  }))
    .filter((artist) => artist.songs.length > 0)
    .sort((a, b) => b.songs.length - a.songs.length || a.name.localeCompare(b.name, "es"));
}

export function getArtist(slug: string) {
  return getArtists().find((artist) => artist.slug === slug) ?? null;
}

/** Keys that have at least one chart, with their songs. */
export function getKeys(): { slug: string; key: MusicKey; songs: Song[] }[] {
  const groups = new Map<string, { slug: string; key: MusicKey; songs: Song[] }>();
  for (const song of songs) {
    const slug = keySlug(song.key);
    const group = groups.get(slug) ?? { slug, key: song.key, songs: [] };
    group.songs.push(song);
    groups.set(slug, group);
  }
  return [...groups.values()].sort((a, b) => b.songs.length - a.songs.length || a.slug.localeCompare(b.slug));
}

export function getThemes(): { theme: Theme; songs: Song[] }[] {
  return (Object.keys(THEME_LABELS) as Theme[])
    .map((theme) => ({ theme, songs: songs.filter((song) => song.themes.includes(theme)) }))
    .filter((group) => group.songs.length > 0);
}

export function searchSongs(query: string, theme?: string): Song[] {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  return songs.filter(
    (song) =>
      (!theme || song.themes.includes(theme as Theme)) &&
      terms.every((term) => song.searchableText.includes(term)),
  );
}

/** Songs that share artist, key or theme, best matches first, to strengthen internal linking. */
export function getRelatedSongs(song: Song, limit = 4): Song[] {
  return songs
    .filter((other) => other.slug !== song.slug)
    .map((other) => ({
      other,
      score:
        (other.artistSlug === song.artistSlug ? 3 : 0) +
        (other.chartKey === song.chartKey ? 2 : 0) +
        other.themes.filter((theme) => song.themes.includes(theme)).length,
    }))
    .sort((a, b) => b.score - a.score || a.other.title.localeCompare(b.other.title, "es"))
    .slice(0, limit)
    .map(({ other }) => other);
}

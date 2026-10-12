// Full catalog: the launch set plus the researched batches. Artists are deduplicated by slug.

import type { Artist, SongEntry } from "@/lib/catalog";
import { ARTISTS_A, SONGS_A } from "./batches/batch-a";
import { ARTISTS_B, SONGS_B } from "./batches/batch-b";
import { ARTISTS_C, SONGS_C } from "./batches/batch-c";
import { ARTISTS_D, SONGS_D } from "./batches/batch-d";
import { ARTISTS_E, SONGS_E } from "./batches/batch-e";
import { ARTISTS as CORE_ARTISTS, SONGS as CORE_SONGS } from "./songs";

const artists = new Map<string, Artist>();
for (const artist of [...CORE_ARTISTS, ...ARTISTS_A, ...ARTISTS_B, ...ARTISTS_C, ...ARTISTS_D, ...ARTISTS_E]) {
  if (!artists.has(artist.slug)) artists.set(artist.slug, artist);
}

export const ARTISTS: Artist[] = [...artists.values()];
export const SONGS: SongEntry[] = [...CORE_SONGS, ...SONGS_A, ...SONGS_B, ...SONGS_C, ...SONGS_D, ...SONGS_E];

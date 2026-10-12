import type { MetadataRoute } from "next";

import { getArtists, getKeys, getSongs } from "@/lib/catalog";
import { SITE_URL } from "@/lib/seo";

const url = (path: string) => new URL(path, SITE_URL).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  const songs = getSongs();
  const latest = new Date(songs.reduce((max, song) => (song.updatedAt > max ? song.updatedAt : max), "2026-10-12"));

  return [
    { url: url("/"), lastModified: latest, changeFrequency: "weekly", priority: 1 },
    { url: url("/ministerio-de-alabanza"), lastModified: new Date("2026-10-12"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/tonalidades"), lastModified: latest, changeFrequency: "weekly", priority: 0.6 },
    { url: url("/artistas"), lastModified: latest, changeFrequency: "weekly", priority: 0.6 },
    ...songs.map((song) => ({
      url: url(song.route),
      lastModified: new Date(song.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...getArtists().map((artist) => ({
      url: url(artist.route),
      lastModified: latest,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...getKeys().map((group) => ({
      url: url(`/tonalidades/${group.slug}`),
      lastModified: latest,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    { url: url("/retiro-de-contenido"), lastModified: new Date("2026-10-12"), changeFrequency: "yearly", priority: 0.1 },
  ];
}

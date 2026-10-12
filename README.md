# Acordes de Alabanza

Cancionero web de alabanzas y adoración (Next.js App Router) pensado como puerta de entrada
orgánica (SEO) hacia [ChordWeaver](https://samuelcastillogt.github.io/chordsAppWeb/).

Cada alabanza muestra **acordes por sección, sin letra** (las letras pertenecen a sus autores),
con contenido propio para no ser contenido fino:

- tono de la partitura y tono original, compás y BPM;
- lector interactivo: diagramas de acordes, transpositor, tamaño de texto y auto-scroll;
- análisis armónico generado (`lib/harmony.ts`): grados romanos, números Nashville, función
  (tónica/subdominante/dominante, prestados y dominantes secundarias), tabla de capo y la
  progresión del coro en los tonos más usados;
- descripción y consejos para el equipo de alabanza escritos a mano (`data/`);
- preguntas frecuentes con datos estructurados `FAQPage`, `MusicComposition` y `BreadcrumbList`;
- botón «¿Por qué suena así?» que abre ChordWeaver con los acordes y UTM
  (`utm_source=cancionero-alabanza`), medido con el evento GA4 `chordweaver_click`.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Buscador, filtro por tema, hubs por tono y artista, FAQ |
| `/acordes/[slug]` | Ficha de cada alabanza (+ imagen Open Graph generada) |
| `/artistas`, `/artistas/[slug]` | Alabanzas por ministerio/compositor |
| `/tonalidades`, `/tonalidades/[slug]` | Alabanzas por tono, acordes del tono y tonos vecinos |
| `/ministerio-de-alabanza` | Guía para directores (tono, capo, repertorio, Nashville) |
| `/retiro-de-contenido` | Solicitudes de retiro y reporte de errores |
| `/sitemap.xml`, `/robots.txt` | Generados desde el catálogo |

## Ejecutar

```bash
npm install --cache .npm-cache
npm run dev
```

## Configuración

```bash
cp .env.example .env
```

- `NEXT_PUBLIC_SITE_URL`: dominio canónico (en Vercel se usa `VERCEL_PROJECT_PRODUCTION_URL`).
- `NEXT_PUBLIC_CHORDWEAVER_URL`: destino de los enlaces a ChordWeaver.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: GA4 (vacío = sin analítica).
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: verificación de Search Console.
- `NEXT_PUBLIC_CONTACT_EMAIL`: correo para retiros (si falta, enlaza a un issue de GitHub).

## Agregar alabanzas

Los datos viven en `data/songs.ts` y `data/batches/*.ts` (tipo `SongEntry` en `lib/catalog.ts`).
Reglas: nunca incluir letra; acordes en cifrado americano; `about` y `tips` con texto propio.
El build falla si hay slugs duplicados, acordes que no se pueden leer o artistas inexistentes.

Los diagramas de acordes usan `@tombatossals/chords-db` (MIT), ver `THIRD_PARTY_NOTICES.md`.

import type { Song } from "@/lib/catalog";
import { getChordShape } from "@/lib/chords";
import {
  COMMON_KEYS,
  FUNCTION_LABEL,
  analyzeChord,
  capoOptions,
  keyLabel,
  keySymbol,
  parseKey,
  semitonesBetween,
  transposeChord,
  type ChordAnalysis,
} from "@/lib/harmony";

export type SongInsights = {
  analysis: ChordAnalysis[];
  borrowed: ChordAnalysis[];
  barreChords: string[];
  capo: ReturnType<typeof capoOptions>;
  easiestCapo: { capo: number; shapeKey: string; barre: number } | null;
  nashvilleBySection: { label: string; numbers: string }[];
  difficulty: "Fácil" | "Intermedia" | "Avanzada";
};

function needsBarre(symbol: string): boolean {
  const shape = getChordShape(symbol);
  return !shape || shape.barres.length > 0 || shape.baseFret > 1;
}

/** Everything the page says about the harmony is derived here, so text and tables agree. */
export function getSongInsights(song: Song): SongInsights {
  const analysis = song.chords
    .map((chord) => analyzeChord(chord, song.key))
    .filter((item): item is ChordAnalysis => Boolean(item));
  const barreChords = song.chords.filter(needsBarre);
  const capo = capoOptions(song.key, song.chords);
  const easiest = capo
    .filter((option) => option.capo <= 5)
    .map((option) => ({ ...option, barre: option.chords.filter(needsBarre).length }))
    .sort((a, b) => a.barre - b.barre || a.capo - b.capo)[0];

  const nashvilleBySection: SongInsights["nashvilleBySection"] = [];
  const seen = new Set<string>();
  for (const section of song.sections) {
    const numbers = section.chords
      .map((chord) => analyzeChord(chord, song.key)?.nashville ?? chord)
      .join(" – ");
    const id = `${section.label.replace(/\s*\d+$/, "")}:${numbers}`;
    if (seen.has(id)) continue;
    seen.add(id);
    nashvilleBySection.push({ label: section.label, numbers });
  }

  const barreWithBestCapo = easiest ? easiest.barre : barreChords.length;
  const difficulty = barreWithBestCapo === 0 && song.chords.length <= 6
    ? "Fácil"
    : barreWithBestCapo <= 2
      ? "Intermedia"
      : "Avanzada";

  return {
    analysis,
    borrowed: analysis.filter((item) => !item.diatonic),
    barreChords,
    capo,
    easiestCapo:
      // Only worth recommending when it saves at least two barre chords within the first frets.
      easiest && easiest.capo > 0 && barreChords.length - easiest.barre >= 2
        ? { capo: easiest.capo, shapeKey: keySymbol(easiest.shapeKey), barre: easiest.barre }
        : null,
    nashvilleBySection,
    difficulty,
  };
}

export function HarmonyAnalysis({ song, insights }: { song: Song; insights: SongInsights }) {
  const otherKeys = COMMON_KEYS[song.key.mode]
    .map(parseKey)
    .filter((key) => key.tonic !== song.key.tonic);

  return (
    <section className="analysis" aria-labelledby="analysis-title">
      <p className="eyebrow">Análisis armónico</p>
      <h2 id="analysis-title">¿Por qué suena así {song.title}?</h2>
      <p className="section-copy">
        La partitura está en <strong>{keyLabel(song.key)} ({keySymbol(song.key)})</strong>. Estos son
        los grados de cada acorde y la función que cumplen dentro de la tonalidad.
      </p>

      <div className="table-scroll">
        <table className="data-table">
          <caption className="visually-hidden">Función armónica de cada acorde</caption>
          <thead>
            <tr>
              <th scope="col">Acorde</th>
              <th scope="col">Grado</th>
              <th scope="col">Número</th>
              <th scope="col">Función</th>
            </tr>
          </thead>
          <tbody>
            {insights.analysis.map((item) => (
              <tr key={item.symbol}>
                <th scope="row" className="mono">{item.symbol}</th>
                <td className="mono">{item.roman}</td>
                <td className="mono">{item.nashville}</td>
                <td>
                  <span className={`fn-badge fn-${item.fn}`}>{FUNCTION_LABEL[item.fn]}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {insights.borrowed.length ? (
        <ul className="insight-list">
          {insights.borrowed.map((item) => (
            <li key={item.symbol}>
              <strong className="mono">{item.symbol}</strong> ({item.roman}): {item.note}
            </li>
          ))}
        </ul>
      ) : (
        <p className="section-copy">
          Todos los acordes pertenecen a la tonalidad: es una progresión diatónica, por eso suena
          estable y es fácil de seguir para la congregación.
        </p>
      )}

      <h3>La canción en números (sistema Nashville)</h3>
      <p className="section-copy">
        Con los números, el equipo puede tocarla en cualquier tono sin reescribir la partitura.
      </p>
      <dl className="nashville-list">
        {insights.nashvilleBySection.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd className="mono">{row.numbers}</dd>
          </div>
        ))}
      </dl>

      <h3>Capo: formas fáciles para tocar en {keySymbol(song.key)}</h3>
      {insights.capo.length ? (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Capo</th>
                <th scope="col">Formas de</th>
                <th scope="col">Acordes que tocas</th>
              </tr>
            </thead>
            <tbody>
              {insights.capo.map((option) => (
                <tr key={option.capo}>
                  <th scope="row">{option.capo === 0 ? "Sin capo" : `Traste ${option.capo}`}</th>
                  <td className="mono">{keySymbol(option.shapeKey)}</td>
                  <td className="mono">{option.chords.join("  ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="section-copy">
          En este tono no hay una posición de capo con formas abiertas; usa el transpositor para
          buscar un tono cercano.
        </p>
      )}

      <h3>{song.mainSectionLabel} en otros tonos</h3>
      <p className="section-copy">
        Para ajustar la canción a la voz de quien dirige. La progresión del {song.mainSectionLabel.toLowerCase()} en los tonos más usados:
      </p>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Tono</th>
              <th scope="col">Acordes</th>
            </tr>
          </thead>
          <tbody>
            {otherKeys.map((key) => {
              const semitones = semitonesBetween(song.key, key);
              return (
                <tr key={key.tonic}>
                  <th scope="row">{keyLabel(key)}</th>
                  <td className="mono">
                    {song.mainSequence.map((chord) => transposeChord(chord, semitones, key)).join(" – ")}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

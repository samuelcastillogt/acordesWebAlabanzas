// Harmonic analysis computed from each chart: Roman numerals, Nashville numbers, function of
// every chord, capo options and transposition. This is the site's own content on top of the
// chord progression, so it is generated from data instead of written by hand for each song.

import { parseChord, type ParsedChord } from "@/lib/notation";

export type Mode = "major" | "minor";

export type MusicKey = { tonic: number; mode: Mode };

export type HarmonicFunction = "tonica" | "subdominante" | "dominante" | "prestado" | "secundaria" | "otro";

export type ChordAnalysis = {
  symbol: string;
  roman: string;
  nashville: string;
  fn: HarmonicFunction;
  diatonic: boolean;
  /** Plain-language note for non-diatonic chords. */
  note: string | null;
};

const SHARP_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT_NAMES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const LATIN_SHARP = ["Do", "Do♯", "Re", "Re♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];
const LATIN_FLAT = ["Do", "Re♭", "Re", "Mi♭", "Mi", "Fa", "Sol♭", "Sol", "La♭", "La", "Si♭", "Si"];

// Keys whose signature uses flats (major tonic pitch / minor tonic pitch).
const FLAT_MAJOR = new Set([5, 10, 3, 8, 1, 6]);
const FLAT_MINOR = new Set([2, 7, 0, 5, 10, 3]);

const ROMAN: Record<Mode, string[]> = {
  major: ["I", "♭II", "II", "♭III", "III", "IV", "♯IV", "V", "♭VI", "VI", "♭VII", "VII"],
  // Relative to the natural minor scale: III, VI and VII carry no accidental.
  minor: ["I", "♭II", "II", "III", "♯III", "IV", "♯IV", "V", "VI", "♯VI", "VII", "♯VII"],
};
const NASHVILLE = ["1", "b2", "2", "b3", "3", "4", "#4", "5", "b6", "6", "b7", "7"];

/** Triad quality expected on each scale degree (semitones from the tonic). */
const DIATONIC: Record<Mode, Record<number, "M" | "m" | "d">> = {
  major: { 0: "M", 2: "m", 4: "m", 5: "M", 7: "M", 9: "m", 11: "d" },
  minor: { 0: "m", 2: "d", 3: "M", 5: "m", 7: "m", 8: "M", 10: "M" },
};

export const FRIENDLY_SHAPES: Record<Mode, number[]> = {
  // C, D, E, G, A  /  Am, Em, Dm, Bm
  major: [0, 2, 4, 7, 9],
  minor: [9, 4, 2, 11],
};

export function parseKey(value: string): MusicKey {
  const minor = /m$/.test(value) && !/maj$/.test(value);
  const chord = parseChord(minor ? value.slice(0, -1) : value);
  if (!chord) throw new Error(`Invalid key: ${value}`);
  return { tonic: chord.root, mode: minor ? "minor" : "major" };
}

export function usesFlats(key: MusicKey): boolean {
  return key.mode === "major" ? FLAT_MAJOR.has(key.tonic) : FLAT_MINOR.has(key.tonic);
}

export function noteName(pitch: number, key: MusicKey): string {
  return (usesFlats(key) ? FLAT_NAMES : SHARP_NAMES)[((pitch % 12) + 12) % 12];
}

export function latinNoteName(pitch: number, key: MusicKey): string {
  return (usesFlats(key) ? LATIN_FLAT : LATIN_SHARP)[((pitch % 12) + 12) % 12];
}

/** "G", "Em", "Bb". */
export function keySymbol(key: MusicKey): string {
  return `${noteName(key.tonic, key)}${key.mode === "minor" ? "m" : ""}`;
}

/** "Sol mayor", "Mi menor". */
export function keyLabel(key: MusicKey): string {
  return `${latinNoteName(key.tonic, key)} ${key.mode === "minor" ? "menor" : "mayor"}`;
}

export function transposeKey(key: MusicKey, semitones: number): MusicKey {
  return { ...key, tonic: (((key.tonic + semitones) % 12) + 12) % 12 };
}

/** Transposes a chord symbol, spelling it as the target key would. */
export function transposeChord(symbol: string, semitones: number, target: MusicKey): string {
  const chord = parseChord(symbol);
  if (!chord) return symbol;
  const root = noteName(chord.root + semitones, target);
  const bass = chord.bass === null ? "" : `/${noteName(chord.bass + semitones, target)}`;
  return `${root}${chord.suffix}${bass}`;
}

function quality(chord: ParsedChord): "M" | "m" | "d" | "h" {
  const suffix = chord.suffix;
  if (/^(dim|°)/.test(suffix)) return "d";
  if (/^(m7b5|ø)/.test(suffix)) return "h";
  if (/^m(?!aj)/.test(suffix) || /^min/.test(suffix)) return "m";
  return "M";
}

function extension(chord: ParsedChord): string {
  const suffix = chord.suffix.replace(/^(m(?!aj)|min|dim|°|m7b5|ø)/, "");
  return suffix;
}

export function analyzeChord(symbol: string, key: MusicKey): ChordAnalysis | null {
  const chord = parseChord(symbol);
  if (!chord) return null;

  const degree = (chord.root - key.tonic + 12) % 12;
  const q = quality(chord);
  const ext = extension(chord);
  const base = ROMAN[key.mode][degree];
  const roman =
    (q === "M" ? base : base.toLowerCase()) + (q === "d" ? "°" : q === "h" ? "ø" : "") + ext;

  // Roman numerals show inversions with figured bass (V⁶, I⁶₄); Nashville writes the bass as a
  // scale degree (D/F# in G is 5/7).
  let figured = "";
  let nashvilleBass = "";
  if (chord.bass !== null) {
    const fromRoot = (chord.bass - chord.root + 12) % 12;
    const inversion: Record<number, string> = { 3: "⁶", 4: "⁶", 7: "⁶₄", 10: "⁴₂", 11: "⁴₂" };
    nashvilleBass = `/${NASHVILLE[(chord.bass - key.tonic + 12) % 12]}`;
    figured = inversion[fromRoot] ?? nashvilleBass;
  }

  const nashville =
    NASHVILLE[degree] + (q === "m" ? "m" : q === "d" ? "°" : q === "h" ? "ø" : "") + ext + nashvilleBass;

  const expected = DIATONIC[key.mode][degree];
  const diatonic =
    expected !== undefined &&
    (expected === q || (expected === "d" && q === "h") || (key.mode === "minor" && degree === 7 && q === "M"));

  const { fn, note } = classify(degree, q, key.mode, diatonic, ext);

  return { symbol, roman: roman + figured, nashville, fn, diatonic, note };
}

function classify(
  degree: number,
  q: "M" | "m" | "d" | "h",
  mode: Mode,
  diatonic: boolean,
  ext: string,
): { fn: HarmonicFunction; note: string | null } {
  if (mode === "major") {
    if (diatonic) {
      if (degree === 0 && /^7$/.test(ext)) {
        return { fn: "secundaria", note: "La tónica con séptima menor funciona como dominante del IV: empuja hacia el acorde de cuarto grado." };
      }
      if ([0, 4, 9].includes(degree)) return { fn: "tonica", note: null };
      if ([2, 5].includes(degree)) return { fn: "subdominante", note: null };
      return { fn: "dominante", note: null };
    }
    if (q === "M" && degree === 2) {
      return { fn: "secundaria", note: "Es el V del V: un acorde mayor prestado que da impulso extra hacia el quinto grado." };
    }
    if (q === "M" && degree === 4) {
      return { fn: "secundaria", note: "Es el V del vi: prepara la llegada al acorde menor relativo con más tensión." };
    }
    if (q === "M" && degree === 9) {
      return { fn: "secundaria", note: "Es el V del ii: convierte el sexto grado en mayor para dirigirse al segundo grado." };
    }
    if ((q === "M" && [10, 8, 3].includes(degree)) || (q === "m" && degree === 5)) {
      return { fn: "prestado", note: "Acorde prestado del modo menor: oscurece por un momento el color mayor de la canción." };
    }
  } else {
    if (diatonic) {
      if ([0, 3].includes(degree)) return { fn: "tonica", note: null };
      if ([2, 5, 8].includes(degree)) return { fn: "subdominante", note: null };
      return { fn: "dominante", note: null };
    }
    if (q === "M" && degree === 7) return { fn: "dominante", note: null };
    if (q === "M" && degree === 5) {
      return { fn: "prestado", note: "Cuarto grado mayor (sonoridad dórica): da un color más luminoso dentro del tono menor." };
    }
  }
  return { fn: "otro", note: "Acorde fuera de la tonalidad: aporta color y sorpresa a la progresión." };
}

export const FUNCTION_LABEL: Record<HarmonicFunction, string> = {
  tonica: "Tónica · reposo",
  subdominante: "Subdominante · movimiento",
  dominante: "Dominante · tensión",
  prestado: "Prestado",
  secundaria: "Dominante secundaria",
  otro: "Cromático",
};

export type CapoOption = { capo: number; shapeKey: MusicKey; chords: string[] };

/** Capo positions that let the chart be played with open-position chord shapes. */
export function capoOptions(key: MusicKey, chords: string[]): CapoOption[] {
  const options: CapoOption[] = [];
  for (let capo = 0; capo <= 7; capo += 1) {
    const shapeKey = transposeKey(key, -capo);
    if (!FRIENDLY_SHAPES[key.mode].includes(shapeKey.tonic)) continue;
    options.push({ capo, shapeKey, chords: chords.map((chord) => transposeChord(chord, -capo, shapeKey)) });
  }
  return options;
}

export function semitonesBetween(from: MusicKey, to: MusicKey): number {
  const diff = (to.tonic - from.tonic + 12) % 12;
  return diff > 6 ? diff - 12 : diff;
}

/** Common keys for congregational singing, used for the "same progression in other keys" table. */
export const COMMON_KEYS: Record<Mode, string[]> = {
  major: ["C", "D", "E", "F", "G", "A", "Bb"],
  minor: ["Am", "Bm", "Cm", "Dm", "Em", "F#m", "Gm"],
};

export const KEY_SLUGS: Record<string, string> = {
  C: "do-mayor", "C#": "do-sostenido-mayor", Db: "re-bemol-mayor", D: "re-mayor", Eb: "mi-bemol-mayor",
  E: "mi-mayor", F: "fa-mayor", "F#": "fa-sostenido-mayor", Gb: "sol-bemol-mayor", G: "sol-mayor",
  Ab: "la-bemol-mayor", A: "la-mayor", Bb: "si-bemol-mayor", B: "si-mayor",
  Cm: "do-menor", "C#m": "do-sostenido-menor", Dm: "re-menor", Ebm: "mi-bemol-menor", Em: "mi-menor",
  Fm: "fa-menor", "F#m": "fa-sostenido-menor", Gm: "sol-menor", "G#m": "sol-sostenido-menor",
  Am: "la-menor", Bbm: "si-bemol-menor", Bm: "si-menor",
};

export function keySlug(key: MusicKey): string {
  return KEY_SLUGS[keySymbol(key)] ?? keySymbol(key).toLowerCase().replace("#", "-sostenido").replace("b", "-bemol");
}

import { InteractiveSheet } from "@/components/InteractiveSheet";
import type { SongSection } from "@/lib/catalog";
import type { InteractiveSheetLine } from "@/lib/chord-types";
import { buildChordBook, tokenizeChordLine } from "@/lib/chords";

const BARS_PER_LINE = 4;

/**
 * Renders a chord chart (sections of bars, no lyrics) with the interactive reader:
 * diagrams, transposition, text size and auto-scroll.
 */
export function SheetReader({
  sections,
  chords,
  baseKey,
}: {
  sections: SongSection[];
  chords: string[];
  baseKey: string;
}) {
  const lines = sectionsToLines(sections);
  const chordBook = buildChordBook(chords);

  return <InteractiveSheet lines={lines} chords={chords} chordBook={chordBook} baseKey={baseKey} />;
}

export function sectionsToLines(sections: SongSection[]): InteractiveSheetLine[] {
  const lines: InteractiveSheetLine[] = [];
  for (const section of sections) {
    lines.push({
      type: "section",
      value: section.repeat && section.repeat > 1 ? `${section.label} ×${section.repeat}` : section.label,
    });
    for (let start = 0; start < section.chords.length; start += BARS_PER_LINE) {
      const bars = section.chords.slice(start, start + BARS_PER_LINE);
      const value = `| ${bars.map((chord) => chord.padEnd(6)).join(" | ")} |`;
      lines.push({ type: "chord", value, segments: tokenizeChordLine(value) });
    }
    lines.push({ type: "blank", value: "" });
  }
  return lines;
}

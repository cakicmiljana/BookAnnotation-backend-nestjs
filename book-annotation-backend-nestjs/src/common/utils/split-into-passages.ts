// The frontend splits passages the same way.
const BLANK_LINE = /\n\s*\n/g;

export interface Passage {
  start: number;
  end: number;
}

// Splits the text on blank lines. Used by exact search and by the chunker.
export function splitIntoPassages(content: string): Passage[] {
  const passages: Passage[] = [];
  let start = 0;

  for (const separator of content.matchAll(BLANK_LINE)) {
    addPassage(passages, start, separator.index);
    start = separator.index + separator[0].length;
  }
  addPassage(passages, start, content.length);

  return passages;
}

function addPassage(passages: Passage[], start: number, end: number): void {
  if (end > start) {
    passages.push({ start, end });
  }
}

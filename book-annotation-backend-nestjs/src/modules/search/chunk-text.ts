import {
  Passage,
  splitIntoPassages,
} from '../../common/utils/split-into-passages';

// Shorter pieces are merged with the next one; no chunk grows past the maximum.
const MIN_CHUNK_LENGTH = 200;
const MAX_CHUNK_LENGTH = 1500;
// End punctuation, optional closing quotes or bracket, then whitespace
const SENTENCE_BOUNDARY = /([.!?]["'”’)]*)(\s+)/g;
const WHITESPACE = /\s/;

export interface TextChunk {
  startOffset: number;
  endOffset: number;
  // always equal to content.slice(startOffset, endOffset)
  text: string;
}

export function chunkText(content: string): TextChunk[] {
  const pieces = splitIntoPassages(content).flatMap((passage) =>
    splitLongPassage(content, passage),
  );
  return mergeShortPieces(pieces).map((piece) => ({
    startOffset: piece.start,
    endOffset: piece.end,
    text: content.slice(piece.start, piece.end),
  }));
}

// Groups whole sentences into pieces of at most MAX_CHUNK_LENGTH.
function splitLongPassage(content: string, passage: Passage): Passage[] {
  if (lengthOf(passage) <= MAX_CHUNK_LENGTH) {
    return [passage];
  }

  const sentences = splitIntoSentences(content, passage).flatMap((sentence) =>
    cutAtWhitespace(content, sentence),
  );
  const pieces: Passage[] = [];
  for (const sentence of sentences) {
    const lastPiece = pieces[pieces.length - 1];
    if (lastPiece && sentence.end - lastPiece.start <= MAX_CHUNK_LENGTH) {
      lastPiece.end = sentence.end;
    } else {
      pieces.push({ ...sentence });
    }
  }
  return pieces;
}

function splitIntoSentences(content: string, passage: Passage): Passage[] {
  const sentences: Passage[] = [];
  const passageText = content.slice(passage.start, passage.end);
  let start = passage.start;

  for (const boundary of passageText.matchAll(SENTENCE_BOUNDARY)) {
    const punctuation = boundary[1];
    const whitespace = boundary[2];
    const end = passage.start + boundary.index + punctuation.length;
    sentences.push({ start, end });
    start = end + whitespace.length;
  }
  if (start < passage.end) {
    sentences.push({ start, end: passage.end });
  }
  return sentences;
}

// A sentence longer than the maximum is cut at the last whitespace before it.
function cutAtWhitespace(content: string, sentence: Passage): Passage[] {
  const pieces: Passage[] = [];
  let start = sentence.start;

  while (sentence.end - start > MAX_CHUNK_LENGTH) {
    let cut = start + MAX_CHUNK_LENGTH;
    while (cut > start && !WHITESPACE.test(content[cut])) {
      cut--;
    }
    // no whitespace at all: cut in the middle of the word
    if (cut === start) {
      cut = start + MAX_CHUNK_LENGTH;
    }
    pieces.push({ start, end: cut });

    start = cut;
    while (start < sentence.end && WHITESPACE.test(content[start])) {
      start++;
    }
  }
  if (start < sentence.end) {
    pieces.push({ start, end: sentence.end });
  }
  return pieces;
}

// A short piece takes in the pieces after it until it is long enough.
function mergeShortPieces(pieces: Passage[]): Passage[] {
  const merged: Passage[] = [];
  for (const piece of pieces) {
    const lastPiece = merged[merged.length - 1];
    const lastIsShort = lastPiece && lengthOf(lastPiece) < MIN_CHUNK_LENGTH;
    if (lastIsShort && piece.end - lastPiece.start <= MAX_CHUNK_LENGTH) {
      lastPiece.end = piece.end;
    } else {
      merged.push({ ...piece });
    }
  }
  return merged;
}

function lengthOf(passage: Passage): number {
  return passage.end - passage.start;
}

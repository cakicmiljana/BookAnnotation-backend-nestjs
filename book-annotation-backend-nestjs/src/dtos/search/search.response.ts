import { SearchMode } from '../../models/enums/search-mode.enum';

export class PassageResult {
  // passage start and end in the full text
  offset: number;
  endOffset: number;
  // passage text, cut to the frontend's preview length
  text: string;
  // exact mode: absolute offsets of the match
  matchStart?: number;
  matchEnd?: number;
  // semantic mode: similarity 0..1
  score?: number;
}

export class SearchResponse {
  mode: SearchMode;
  // exact mode: number of occurrences, also those past the limit
  total: number;
  results: PassageResult[];
}

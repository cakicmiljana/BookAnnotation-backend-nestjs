import { Injectable, NotImplementedException } from '@nestjs/common';
import {
  PassageResult,
  SearchResponse,
} from '../../dtos/search/search.response';
import { SearchQueryDto } from '../../dtos/search/search-query.dto';
import { SearchMode } from '../../models/enums/search-mode.enum';
import { SearchScope } from '../../models/enums/search-scope.enum';
import { EditionsService } from '../editions/editions.service';

const PREVIEW_LENGTH = 360;
// The frontend splits passages the same way.
const BLANK_LINE = /\n\s*\n/g;
const REGEX_SPECIAL_CHARACTERS = /[.*+?^${}()|[\]\\]/g;

interface Passage {
  start: number;
  end: number;
}

@Injectable()
export class SearchService {
  constructor(private readonly editionsService: EditionsService) {}

  async search(
    userId: number,
    editionId: number,
    query: SearchQueryDto,
  ): Promise<SearchResponse> {
    if (query.mode === SearchMode.Semantic) {
      throw new NotImplementedException('Semantic search is not available yet');
    }
    // checks that the user can access the edition
    const { content } = await this.editionsService.getContent(
      userId,
      editionId,
    );
    return this.searchExact(content, query);
  }

  private searchExact(content: string, query: SearchQueryDto): SearchResponse {
    let passages = this.splitIntoPassages(content);
    if (query.scope === SearchScope.Opening) {
      passages = passages.slice(0, 1);
    }

    const results: PassageResult[] = [];
    let total = 0;

    for (const passage of passages) {
      const passageText = content.slice(passage.start, passage.end);
      const matchStarts = this.findMatchStarts(passageText, query.q);
      total += matchStarts.length;

      for (const matchStart of matchStarts) {
        if (results.length < query.limit) {
          results.push({
            offset: passage.start,
            endOffset: passage.end,
            text: passageText.slice(0, PREVIEW_LENGTH),
            matchStart: passage.start + matchStart,
            matchEnd: passage.start + matchStart + query.q.length,
          });
        }
      }
    }

    return { mode: SearchMode.Exact, total, results };
  }

  // Case-insensitive, literal match: the query is escaped before it becomes a regex.
  private findMatchStarts(text: string, searchText: string): number[] {
    const escaped = searchText.replace(REGEX_SPECIAL_CHARACTERS, '\\$&');
    const pattern = new RegExp(escaped, 'gi');
    return Array.from(text.matchAll(pattern), (match) => match.index);
  }

  private splitIntoPassages(content: string): Passage[] {
    const passages: Passage[] = [];
    let start = 0;

    for (const separator of content.matchAll(BLANK_LINE)) {
      this.addPassage(passages, start, separator.index);
      start = separator.index + separator[0].length;
    }
    this.addPassage(passages, start, content.length);

    return passages;
  }

  private addPassage(passages: Passage[], start: number, end: number): void {
    if (end > start) {
      passages.push({ start, end });
    }
  }
}

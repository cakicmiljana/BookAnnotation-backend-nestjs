import {
  BadGatewayException,
  ConflictException,
  Inject,
  Injectable,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { splitIntoPassages } from '../../common/utils/split-into-passages';
import {
  PassageResult,
  SearchResponse,
} from '../../dtos/search/search.response';
import { SearchQueryDto } from '../../dtos/search/search-query.dto';
import { IndexingStatus } from '../../models/enums/indexing-status.enum';
import { SearchMode } from '../../models/enums/search-mode.enum';
import { EditionsService } from '../editions/editions.service';
import {
  EMBEDDING_PROVIDER,
  type EmbeddingProvider,
} from '../embeddings/embedding-provider.interface';

const PREVIEW_LENGTH = 360;
const REGEX_SPECIAL_CHARACTERS = /[.*+?^${}()|[\]\\]/g;

// A row of the semantic search query
interface ChunkMatch {
  start_offset: number;
  end_offset: number;
  text: string;
  distance: number;
}

@Injectable()
export class SearchService {
  constructor(
    private readonly editionsService: EditionsService,
    private readonly dataSource: DataSource,
    @Inject(EMBEDDING_PROVIDER)
    private readonly embeddingProvider: EmbeddingProvider,
  ) {}

  async search(
    userId: number,
    editionId: number,
    query: SearchQueryDto,
  ): Promise<SearchResponse> {
    if (query.mode === SearchMode.Semantic) {
      return this.searchSemantic(userId, editionId, query);
    }
    // checks that the user can access the edition
    const { content } = await this.editionsService.getContent(
      userId,
      editionId,
    );
    return this.searchExact(content, query);
  }

  private searchExact(content: string, query: SearchQueryDto): SearchResponse {
    const passages = splitIntoPassages(content);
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

  private async searchSemantic(
    userId: number,
    editionId: number,
    query: SearchQueryDto,
  ): Promise<SearchResponse> {
    // checks that the user can access the edition
    const edition = await this.editionsService.findAccessibleEdition(
      editionId,
      userId,
    );
    if (edition.indexingStatus !== IndexingStatus.Ready) {
      throw new ConflictException(
        'This edition is still being prepared for semantic search',
      );
    }

    // embed the users search query
    const queryVector = await this.embedQuery(query.q);
    const matches = await this.findClosestChunks(
      editionId,
      queryVector,
      query.limit,
    );

    const results: PassageResult[] = matches.map((match) => ({
      offset: match.start_offset,
      endOffset: match.end_offset,
      text: match.text.slice(0, PREVIEW_LENGTH),
      score: this.toScore(match.distance),
    }));
    return { mode: SearchMode.Semantic, total: results.length, results };
  }

  private async embedQuery(searchText: string): Promise<number[]> {
    try {
      const [vector] = await this.embeddingProvider.embed(
        [searchText],
        'query',
      );
      return vector;
    } catch {
      throw new BadGatewayException('Semantic search is unavailable right now');
    }
  }

  // <=> is pgvector's cosine distance: 0 = same direction, larger = less similar.
  private findClosestChunks(
    editionId: number,
    queryVector: number[],
    limit: number,
  ): Promise<ChunkMatch[]> {
    const parameters = [`[${queryVector.join(',')}]`, editionId, limit];

    return this.dataSource.transaction(async (manager) => {
      // The HNSW index searches all editions; without this, filtering to one
      // edition afterwards could leave too few results.
      await manager.query(`SET LOCAL hnsw.iterative_scan = strict_order`);
      return manager.query<ChunkMatch[]>(
        `SELECT start_offset, end_offset, text, embedding <=> $1::vector AS distance
         FROM passage_chunks
         WHERE edition_id = $2
         ORDER BY embedding <=> $1::vector
         LIMIT $3`,
        parameters,
      );
    });
  }

  // Similarity 0..1, where 1 is the closest
  private toScore(distance: number): number {
    return Math.min(1, Math.max(0, 1 - distance));
  }
}

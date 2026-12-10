import { Inject, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Edition } from '../../models/edition';
import { IndexingStatus } from '../../models/enums/indexing-status.enum';
import { PassageChunk } from '../../models/passage-chunk';
import {
  EMBEDDING_PROVIDER,
  type EmbeddingProvider,
} from '../embeddings/embedding-provider.interface';
import { chunkText, TextChunk } from './chunk-text';

// Chunks per embedding request and per insert. Well under Voyage's limits
// (1000 texts and about 320K tokens per request).
const BATCH_SIZE = 128;

// Prepares an edition for semantic search: chunk, embed, store.
@Injectable()
export class PassageIndexingService {
  private readonly logger = new Logger(PassageIndexingService.name);

  constructor(
    @InjectRepository(Edition)
    private readonly editionsRepository: Repository<Edition>,
    private readonly dataSource: DataSource,
    @Inject(EMBEDDING_PROVIDER)
    private readonly embeddingProvider: EmbeddingProvider,
  ) {}

  // Never throws for an indexing error: the edition is marked as failed instead.
  async indexEdition(editionId: number): Promise<IndexingStatus> {
    try {
      const content = await this.loadContent(editionId);
      const chunks = chunkText(content);
      // embeddings are fetched before the transaction, so it stays short
      const embeddings = await this.embedInBatches(chunks);
      await this.saveChunks(editionId, chunks, embeddings);

      this.logger.log(`Edition ${editionId} indexed: ${chunks.length} chunks`);
      return IndexingStatus.Ready;
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      this.logger.error(`Indexing edition ${editionId} failed: ${reason}`);

      await this.editionsRepository.update(editionId, {
        indexingStatus: IndexingStatus.Failed,
      });
      return IndexingStatus.Failed;
    }
  }

  private async loadContent(editionId: number): Promise<string> {
    const edition = await this.editionsRepository.findOne({
      where: { id: editionId },
      select: { id: true, content: true },
    });
    if (!edition) {
      throw new Error(`Edition ${editionId} was not found`);
    }
    return edition.content;
  }

  private async embedInBatches(chunks: TextChunk[]): Promise<number[][]> {
    const embeddings: number[][] = [];
    for (let start = 0; start < chunks.length; start += BATCH_SIZE) {
      const texts = chunks
        .slice(start, start + BATCH_SIZE)
        .map((chunk) => chunk.text);
      const vectors = await this.embeddingProvider.embed(texts, 'document');
      embeddings.push(...vectors);
    }
    return embeddings;
  }

  // Replaces the edition's old chunks; all or nothing.
  private async saveChunks(
    editionId: number,
    chunks: TextChunk[],
    embeddings: number[][],
  ): Promise<void> {
    const rows = chunks.map((chunk, i) => ({
      editionId,
      startOffset: chunk.startOffset,
      endOffset: chunk.endOffset,
      text: chunk.text,
      embedding: embeddings[i],
    }));

    await this.dataSource.transaction(async (manager) => {
      await manager.delete(PassageChunk, { editionId });
      for (let start = 0; start < rows.length; start += BATCH_SIZE) {
        await manager.insert(
          PassageChunk,
          rows.slice(start, start + BATCH_SIZE),
        );
      }
      await manager.update(Edition, editionId, {
        indexingStatus: IndexingStatus.Ready,
      });
    });
  }
}

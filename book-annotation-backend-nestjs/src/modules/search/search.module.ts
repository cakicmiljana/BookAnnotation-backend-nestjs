import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Edition } from '../../models/edition';
import { PassageChunk } from '../../models/passage-chunk';
import { EditionsModule } from '../editions/editions.module';
import { EmbeddingsModule } from '../embeddings/embeddings.module';
import { InProcessIndexingQueue } from './in-process-indexing.queue';
import { INDEXING_QUEUE } from './indexing-queue.interface';
import { PassageIndexingService } from './passage-indexing.service';
import { SearchController } from './search.controller';
import { SearchService } from './search.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Edition, PassageChunk]),
    EditionsModule,
    EmbeddingsModule,
  ],
  controllers: [SearchController],
  providers: [
    SearchService,
    PassageIndexingService,
    { provide: INDEXING_QUEUE, useClass: InProcessIndexingQueue },
  ],
  exports: [PassageIndexingService, INDEXING_QUEUE],
})
export class SearchModule {}

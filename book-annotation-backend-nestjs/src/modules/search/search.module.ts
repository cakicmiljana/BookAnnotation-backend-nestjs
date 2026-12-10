import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Edition } from '../../models/edition';
import { PassageChunk } from '../../models/passage-chunk';
import { EditionsModule } from '../editions/editions.module';
import { EmbeddingsModule } from '../embeddings/embeddings.module';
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
  providers: [SearchService, PassageIndexingService],
  exports: [PassageIndexingService],
})
export class SearchModule {}

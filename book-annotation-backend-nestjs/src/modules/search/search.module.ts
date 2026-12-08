import { Module } from '@nestjs/common';
import { EditionsModule } from '../editions/editions.module';
import { SearchController } from './search.controller';
import { SearchService } from './search.service';

@Module({
  imports: [EditionsModule],
  controllers: [SearchController],
  providers: [SearchService],
})
export class SearchModule {}

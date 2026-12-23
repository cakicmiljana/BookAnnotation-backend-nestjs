import { Module } from '@nestjs/common';
import { EditionsModule } from '../editions/editions.module';
import { LlmModule } from '../llm/llm.module';
import { AnalysisController } from './analysis.controller';
import { AnalysisService } from './analysis.service';

@Module({
  imports: [EditionsModule, LlmModule],
  controllers: [AnalysisController],
  providers: [AnalysisService],
})
export class AnalysisModule {}

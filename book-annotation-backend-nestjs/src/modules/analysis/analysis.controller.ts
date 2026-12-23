import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserThrottlerGuard } from '../../common/guards/user-throttler.guard';
import { ANALYSIS_RATE_LIMIT } from '../../common/rate-limits';
import type { AuthenticatedUser } from '../../common/types/authenticated-user';
import { AnalyzePassageDto } from '../../dtos/analysis/analyze-passage.dto';
import { FollowUpDto } from '../../dtos/analysis/follow-up.dto';
import { FollowUpResponse } from '../../dtos/analysis/follow-up.response';
import { PassageAnalysisResponse } from '../../dtos/analysis/passage-analysis.response';
import { AnalysisService } from './analysis.service';

// Stateless: nothing is stored. Each route has its own limit per user.
@ApiBearerAuth()
@UseGuards(UserThrottlerGuard)
@Throttle(ANALYSIS_RATE_LIMIT)
@Controller('analysis')
export class AnalysisController {
  constructor(private readonly analysisService: AnalysisService) {}

  @HttpCode(HttpStatus.OK)
  @Post()
  analyze(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: AnalyzePassageDto,
  ): Promise<PassageAnalysisResponse> {
    return this.analysisService.analyze(user.id, dto);
  }

  @HttpCode(HttpStatus.OK)
  @Post('follow-up')
  followUp(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: FollowUpDto,
  ): Promise<FollowUpResponse> {
    return this.analysisService.followUp(user.id, dto);
  }
}

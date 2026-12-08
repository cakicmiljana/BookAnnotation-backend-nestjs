import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/authenticated-user';
import { SearchQueryDto } from '../../dtos/search/search-query.dto';
import { SearchResponse } from '../../dtos/search/search.response';
import { SearchService } from './search.service';

@ApiBearerAuth()
@Controller('editions/:editionId/search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  search(
    @CurrentUser() user: AuthenticatedUser,
    @Param('editionId', ParseIntPipe) editionId: number,
    @Query() query: SearchQueryDto,
  ): Promise<SearchResponse> {
    return this.searchService.search(user.id, editionId, query);
  }
}

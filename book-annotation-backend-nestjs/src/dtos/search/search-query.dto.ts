import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';
import { SearchMode } from '../../models/enums/search-mode.enum';
import { SearchScope } from '../../models/enums/search-scope.enum';

export class SearchQueryDto {
  // not trimmed: the search is literal, so spaces are part of the query
  @IsString()
  @Length(1, 200)
  q: string;

  @IsOptional()
  @IsEnum(SearchMode)
  mode: SearchMode = SearchMode.Exact;

  @IsOptional()
  @IsEnum(SearchScope)
  scope: SearchScope = SearchScope.All;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit: number = 20;
}

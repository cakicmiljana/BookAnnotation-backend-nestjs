import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { GetEditionQueryDto } from '../editions/get-edition-query.dto';

export const DEFAULT_WORKS_PAGE_SIZE = 9;
export const MAX_WORKS_PAGE_SIZE = 50;

export class GetWorksQueryDto extends GetEditionQueryDto {
  // 1-based page number
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_WORKS_PAGE_SIZE)
  pageSize: number = DEFAULT_WORKS_PAGE_SIZE;
}

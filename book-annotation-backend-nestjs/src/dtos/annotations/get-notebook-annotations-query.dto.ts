import { Transform } from 'class-transformer';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { trim } from '../../common/utils/string.transforms';
import { AnnotationTag } from '../../models/enums/annotation-tag.enum';

export class GetNotebookAnnotationsQueryDto {
  @IsOptional()
  @IsEnum(AnnotationTag)
  tag?: AnnotationTag;

  // searches the comment and the edition title/author
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(200)
  q?: string;
}

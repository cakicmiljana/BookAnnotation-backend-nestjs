import { Transform } from 'class-transformer';
import { IsString, Length, MaxLength } from 'class-validator';
import { trim } from '../../common/utils/string.transforms';
import { AnalyzePassageDto } from './analyze-passage.dto';

// server keeps no analysis history, so the client sends the previous answer back
export class FollowUpDto extends AnalyzePassageDto {
  @IsString()
  @MaxLength(4000)
  previousInterpretation: string;

  @Transform(trim)
  @IsString()
  @Length(1, 500)
  question: string;
}

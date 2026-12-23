import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsNotEmpty,
  IsString,
} from 'class-validator';

// The JSON the model must return for an analysis. AnalysisService validates
// the reply against it and retries once when it does not match.
export class AnalysisModelOutput {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  interpretation: string;

  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(5)
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  themes: string[];

  @IsString()
  @IsNotEmpty()
  motifs: string;

  @IsString()
  @IsNotEmpty()
  quote: string;

  @IsString()
  @IsNotEmpty()
  question: string;
}

// The JSON the model must return for a follow-up question.
export class FollowUpModelOutput {
  @IsString()
  @IsNotEmpty()
  answer: string;
}

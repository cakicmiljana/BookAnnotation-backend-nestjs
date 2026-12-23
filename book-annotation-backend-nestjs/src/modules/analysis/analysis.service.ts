import {
  BadGatewayException,
  BadRequestException,
  Inject,
  Injectable,
  Logger,
} from '@nestjs/common';
import { ClassConstructor, plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import {
  AnalysisModelOutput,
  FollowUpModelOutput,
} from '../../dtos/analysis/analysis-model-output';
import { AnalyzePassageDto } from '../../dtos/analysis/analyze-passage.dto';
import { FollowUpDto } from '../../dtos/analysis/follow-up.dto';
import { FollowUpResponse } from '../../dtos/analysis/follow-up.response';
import { PassageAnalysisResponse } from '../../dtos/analysis/passage-analysis.response';
import { EditionsService } from '../editions/editions.service';
import {
  LLM_PROVIDER,
  type LlmProvider,
  type LlmRequest,
} from '../llm/llm-provider.interface';
import {
  buildAnalysisSystemPrompt,
  buildFollowUpSystemPrompt,
} from './prompts/analysis-system.prompt';
import {
  buildAnalysisMessage,
  buildFollowUpMessage,
  PassageContext,
} from './prompts/passage-message';

const MAX_PASSAGE_LENGTH = 4000;
// The model's thinking counts toward this limit too, so it is generous.
const MAX_TOKENS = 16000;
// One retry when the reply is not valid JSON of the expected shape
const MAX_ATTEMPTS = 2;

@Injectable()
export class AnalysisService {
  private readonly logger = new Logger(AnalysisService.name);

  constructor(
    private readonly editionsService: EditionsService,
    @Inject(LLM_PROVIDER)
    private readonly llmProvider: LlmProvider,
  ) {}

  async analyze(
    userId: number,
    dto: AnalyzePassageDto,
  ): Promise<PassageAnalysisResponse> {
    const context = await this.loadPassage(userId, dto);
    const output = await this.completeAsJson(
      {
        system: buildAnalysisSystemPrompt(dto.lens),
        user: buildAnalysisMessage(context),
        maxTokens: MAX_TOKENS,
      },
      AnalysisModelOutput,
    );

    return {
      lens: dto.lens,
      title: output.title,
      interpretation: output.interpretation,
      themes: output.themes,
      motifs: output.motifs,
      quote: output.quote,
      question: output.question,
      passage: {
        startOffset: dto.startOffset,
        endOffset: dto.endOffset,
        text: context.passage,
      },
    };
  }

  async followUp(userId: number, dto: FollowUpDto): Promise<FollowUpResponse> {
    const context = await this.loadPassage(userId, dto);
    const output = await this.completeAsJson(
      {
        system: buildFollowUpSystemPrompt(dto.lens),
        user: buildFollowUpMessage(
          context,
          dto.previousInterpretation,
          dto.question,
        ),
        maxTokens: MAX_TOKENS,
      },
      FollowUpModelOutput,
    );
    return { answer: output.answer };
  }

  // The passage always comes from the stored text, never from the client.
  private async loadPassage(
    userId: number,
    dto: AnalyzePassageDto,
  ): Promise<PassageContext> {
    // both calls check that the user can access the edition (404 otherwise)
    const edition = await this.editionsService.findAccessibleEdition(
      dto.editionId,
      userId,
    );
    const { content } = await this.editionsService.getContent(
      userId,
      dto.editionId,
    );

    this.validatePassageOffsets(dto.startOffset, dto.endOffset, content.length);
    const passage = content.slice(dto.startOffset, dto.endOffset);
    if (passage.trim() === '') {
      throw new BadRequestException('The passage contains no text');
    }

    return {
      title: edition.work.title,
      author: edition.work.author,
      language: edition.language,
      passage,
    };
  }

  private validatePassageOffsets(
    startOffset: number,
    endOffset: number,
    contentLength: number,
  ): void {
    if (endOffset <= startOffset) {
      throw new BadRequestException(
        'endOffset must be greater than startOffset',
      );
    }
    if (endOffset > contentLength) {
      throw new BadRequestException(
        `endOffset must not be greater than ${contentLength}`,
      );
    }
    if (endOffset - startOffset > MAX_PASSAGE_LENGTH) {
      throw new BadRequestException(
        `The passage must not be longer than ${MAX_PASSAGE_LENGTH} characters`,
      );
    }
  }

  // Asks the model and checks the reply; an invalid reply is retried once.
  private async completeAsJson<T extends object>(
    request: LlmRequest,
    outputClass: ClassConstructor<T>,
  ): Promise<T> {
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      const reply = await this.askModel(request);
      const output = this.parseReply(reply, outputClass);
      if (output) {
        return output;
      }
      this.logger.warn(
        `The model reply was not valid JSON of the expected shape (attempt ${attempt} of ${MAX_ATTEMPTS})`,
      );
    }
    throw new BadGatewayException('The analysis could not be generated');
  }

  // A provider error (timeout, outage, refusal) is not retried here:
  // the SDK has already retried once.
  private async askModel(request: LlmRequest): Promise<string> {
    try {
      return await this.llmProvider.complete(request);
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      this.logger.error(`The language model request failed: ${reason}`);
      throw new BadGatewayException('The analysis could not be generated');
    }
  }

  // Returns null when the reply is not a JSON object that passes validation.
  private parseReply<T extends object>(
    reply: string,
    outputClass: ClassConstructor<T>,
  ): T | null {
    // tolerates text or code fences around the object, despite the prompt
    const start = reply.indexOf('{');
    const end = reply.lastIndexOf('}');
    if (start === -1 || end < start) {
      return null;
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(reply.slice(start, end + 1));
    } catch {
      return null;
    }
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      Array.isArray(parsed)
    ) {
      return null;
    }

    const output = plainToInstance(outputClass, parsed);
    return validateSync(output).length === 0 ? output : null;
  }
}

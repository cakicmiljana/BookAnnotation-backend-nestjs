import Anthropic from '@anthropic-ai/sdk';
import { LlmProvider, LlmRequest } from './llm-provider.interface';

// The spec asks for a provider timeout of about 30 s.
const REQUEST_TIMEOUT_MS = 30_000;

export interface AnthropicOptions {
  apiKey: string;
  model: string;
}

export class AnthropicLlmProvider implements LlmProvider {
  private readonly client: Anthropic;

  constructor(private readonly options: AnthropicOptions) {
    this.client = new Anthropic({
      apiKey: options.apiKey,
      timeout: REQUEST_TIMEOUT_MS,
      // one retry on overload or a network error, so a request waits at most ~60 s
      maxRetries: 1,
    });
  }

  async complete(request: LlmRequest): Promise<string> {
    const response = await this.client.beta.messages.create({
      model: this.options.model,
      max_tokens: request.maxTokens,
      system: request.system,
      messages: [{ role: 'user', content: request.user }],
      // the model always thinks before answering; effort sets how much
      output_config: { effort: 'medium' },
      // if the model declines for safety reasons, the API retries on a fallback model
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
    });

    if (response.stop_reason === 'refusal') {
      throw new Error('The model declined to answer');
    }
    if (response.stop_reason === 'max_tokens') {
      throw new Error('The model reply was cut off at the token limit');
    }

    // the reply may contain thinking blocks; only the text blocks are the answer
    const text = response.content
      .map((block) => (block.type === 'text' ? block.text : ''))
      .join('');
    if (!text) {
      throw new Error('The model returned no text');
    }
    return text;
  }
}

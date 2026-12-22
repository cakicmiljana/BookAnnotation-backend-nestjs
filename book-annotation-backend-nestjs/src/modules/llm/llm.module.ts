import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EnvironmentVariables } from '../../config/env.validation';
import { AnthropicLlmProvider } from './anthropic-llm.provider';
import { FakeLlmProvider } from './fake-llm.provider';
import { LLM_PROVIDER, LlmProvider } from './llm-provider.interface';

// Picks the provider from the environment once, at startup.
function createLlmProvider(
  config: ConfigService<EnvironmentVariables, true>,
): LlmProvider {
  if (config.get('AI_PROVIDER', { infer: true }) === 'anthropic') {
    return new AnthropicLlmProvider({
      // both required by env validation when the provider is anthropic
      apiKey: config.get('AI_API_KEY', { infer: true }) ?? '',
      model: config.get('AI_MODEL', { infer: true }) ?? '',
    });
  }
  return new FakeLlmProvider();
}

@Module({
  providers: [
    {
      provide: LLM_PROVIDER,
      inject: [ConfigService],
      useFactory: createLlmProvider,
    },
  ],
  exports: [LLM_PROVIDER],
})
export class LlmModule {}

import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EnvironmentVariables } from '../../config/env.validation';
import { EMBEDDING_VECTOR_SIZE } from '../../models/passage-chunk';
import {
  EMBEDDING_PROVIDER,
  EmbeddingProvider,
} from './embedding-provider.interface';
import { FakeEmbeddingProvider } from './fake-embedding.provider';
import { VoyageEmbeddingProvider } from './voyage-embedding.provider';

// Picks the provider from the environment once, at startup.
function createEmbeddingProvider(
  config: ConfigService<EnvironmentVariables, true>,
): EmbeddingProvider {
  const dimensions = config.get('EMBEDDING_DIMENSIONS', { infer: true });
  if (dimensions !== EMBEDDING_VECTOR_SIZE) {
    throw new Error(
      `EMBEDDING_DIMENSIONS is ${dimensions}, but the database stores vectors of size ${EMBEDDING_VECTOR_SIZE}`,
    );
  }

  if (config.get('EMBEDDING_PROVIDER', { infer: true }) === 'voyage') {
    return new VoyageEmbeddingProvider({
      // required by env validation when the provider is voyage
      apiKey: config.get('EMBEDDING_API_KEY', { infer: true }) ?? '',
      model: config.get('EMBEDDING_MODEL', { infer: true }),
      dimensions,
    });
  }
  return new FakeEmbeddingProvider(dimensions);
}

@Module({
  providers: [
    {
      provide: EMBEDDING_PROVIDER,
      inject: [ConfigService],
      useFactory: createEmbeddingProvider,
    },
  ],
  exports: [EMBEDDING_PROVIDER],
})
export class EmbeddingsModule {}

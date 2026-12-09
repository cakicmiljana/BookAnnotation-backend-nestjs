import { plainToInstance, Transform } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Length,
  Matches,
  Max,
  Min,
  MinLength,
  ValidateIf,
  validateSync,
} from 'class-validator';
import { emptyStringToNull } from '../common/utils/string.transforms';

const EMBEDDING_PROVIDERS = ['voyage'];
const AI_PROVIDERS = ['anthropic'];

export class EnvironmentVariables {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(65535)
  PORT: number = 3000;

  // The frontend's origin
  @IsUrl({ require_tld: false, require_protocol: true })
  CORS_ORIGIN: string;

  // Signs login tokens
  @IsString()
  @MinLength(32)
  JWT_SECRET: string;

  // Token lifetime
  @IsOptional()
  @Matches(/^\d+(ms|s|m|h|d|w|y)?$/, {
    message: 'JWT_EXPIRES_IN must look like 3600, 30m, 12h or 1d',
  })
  JWT_EXPIRES_IN: string = '1d';

  @IsString()
  @IsNotEmpty()
  DATABASE_HOST: string;

  @IsInt()
  @Min(1)
  @Max(65535)
  DATABASE_PORT: number;

  @IsString()
  @IsNotEmpty()
  DATABASE_USER: string;

  @IsString()
  DATABASE_PASSWORD: string;

  @IsString()
  @IsNotEmpty()
  DATABASE_NAME: string;

  // Largest file accepted by POST /api/editions, in bytes (default 10 MB)
  @IsOptional()
  @IsInt()
  @Min(1)
  UPLOAD_MAX_BYTES: number = 10485760;

  // Password for the seeded user
  @IsOptional()
  @IsString()
  @Length(8, 72)
  SEED_USER_PASSWORD?: string;

  // Semantic search. Empty provider = fake embeddings for local development.
  @IsOptional()
  @Transform(emptyStringToNull)
  @IsIn(EMBEDDING_PROVIDERS)
  EMBEDDING_PROVIDER?: string | null;

  @ValidateIf(
    (environment: EnvironmentVariables) => !!environment.EMBEDDING_PROVIDER,
  )
  @IsString()
  @IsNotEmpty()
  EMBEDDING_API_KEY?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  EMBEDDING_MODEL: string = 'voyage-4';

  // Must match the vector size in the passage_chunks migration
  @IsOptional()
  @IsIn([256, 512, 1024, 2048])
  EMBEDDING_DIMENSIONS: number = 1024;

  // AI analysis. Empty provider = fake answers for local development.
  @IsOptional()
  @Transform(emptyStringToNull)
  @IsIn(AI_PROVIDERS)
  AI_PROVIDER?: string | null;

  @ValidateIf((environment: EnvironmentVariables) => !!environment.AI_PROVIDER)
  @IsString()
  @IsNotEmpty()
  AI_API_KEY?: string;

  @ValidateIf((environment: EnvironmentVariables) => !!environment.AI_PROVIDER)
  @IsString()
  @IsNotEmpty()
  AI_MODEL?: string;
}

// Runs once at startup; the app refuses to start with an invalid environment
export function validateEnvironment(
  config: Record<string, unknown>,
): EnvironmentVariables {
  const environment = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });
  const errors = validateSync(environment);
  if (errors.length > 0) {
    const problems = errors.flatMap((error) =>
      Object.values(error.constraints ?? {}),
    );
    throw new Error(
      `Invalid environment configuration:\n- ${problems.join('\n- ')}`,
    );
  }
  return environment;
}

import { ExecutionContext, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { SearchMode } from '../../models/enums/search-mode.enum';
import { UserThrottlerGuard } from './user-throttler.guard';

// Only semantic search calls the embedding provider, so exact search is not limited.
@Injectable()
export class SemanticSearchThrottlerGuard extends UserThrottlerGuard {
  protected shouldSkip(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    return Promise.resolve(request.query.mode !== SearchMode.Semantic);
  }
}

import { Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import type { Request } from 'express';
import type { AuthenticatedUser } from '../types/authenticated-user';

// Counts requests per logged-in user; before login (login, register) per IP address.
// Users on one network share an IP, so counting them by IP would limit them together.
@Injectable()
export class UserThrottlerGuard extends ThrottlerGuard {
  protected getTracker(req: Record<string, unknown>): Promise<string> {
    const request = req as unknown as Request & { user?: AuthenticatedUser };
    if (request.user) {
      return Promise.resolve(`user-${request.user.id}`);
    }
    return Promise.resolve(`ip-${request.ip}`);
  }
}

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { AuthenticatedUser } from '../types/authenticated-user';

// Runs LocalStrategy on POST /auth/login.
@Injectable()
export class LocalAuthGuard extends AuthGuard('local') {
  handleRequest<TUser = AuthenticatedUser>(
    error: unknown,
    user: TUser | false,
  ): TUser {
    if (error || !user) {
      throw new UnauthorizedException('Invalid username or password');
    }
    return user;
  }
}

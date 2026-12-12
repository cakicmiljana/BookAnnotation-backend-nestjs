import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { LocalAuthGuard } from '../../common/guards/local-auth.guard';
import { UserThrottlerGuard } from '../../common/guards/user-throttler.guard';
import { AUTH_RATE_LIMIT } from '../../common/rate-limits';
import type { AuthenticatedUser } from '../../common/types/authenticated-user';
import { LoginDto } from '../../dtos/auth/login.dto';
import { LoginResponse } from '../../dtos/auth/login.response';
import { RegisterDto } from '../../dtos/auth/register.dto';
import { UserResponse } from '../../dtos/users/user.response';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  @Public()
  // The throttler runs first, so even wrong passwords are counted.
  @UseGuards(UserThrottlerGuard, LocalAuthGuard)
  @Throttle(AUTH_RATE_LIMIT)
  @HttpCode(HttpStatus.OK)
  @ApiBody({ type: LoginDto })
  @Post('login')
  login(@CurrentUser() user: AuthenticatedUser): Promise<LoginResponse> {
    return this.authService.issueToken(user);
  }

  @Public()
  @UseGuards(UserThrottlerGuard)
  @Throttle(AUTH_RATE_LIMIT)
  @Post('register')
  register(@Body() dto: RegisterDto): Promise<LoginResponse> {
    return this.authService.register(dto);
  }

  @ApiBearerAuth()
  @Get('me')
  me(@CurrentUser() user: AuthenticatedUser): Promise<UserResponse> {
    return this.usersService.getProfile(user.id);
  }
}

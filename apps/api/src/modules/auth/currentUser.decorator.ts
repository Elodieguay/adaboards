import { createParamDecorator, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';

export interface JwtUser {
  userId: string;
  email: string;
  fullname: string;
}

export const CurrentUser = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): JwtUser => {
 // on caste la req localement pour éviter l’augmentation de module
    const req = ctx.switchToHttp().getRequest() as { user?: JwtUser };

    if (!req.user) {
      // si jamais le guard n'a pas peuplé user
      throw new UnauthorizedException('No authenticated user on request');
    }

    return req.user;
  },
);
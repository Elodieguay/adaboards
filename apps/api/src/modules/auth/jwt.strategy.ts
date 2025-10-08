import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';

const cookieExtractor = (req: Request) =>
  req?.cookies?.[process.env.JWT_COOKIE_NAME || 'auth_token'] ?? null;

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
      secretOrKey: process.env.JWT_SECRET!,
      ignoreExpiration: false,
    });
  }
  async validate(payload: any) {
    // accessible via req.user
    return { userId: payload.sub, email: payload.email, fullname: payload.fullname };
  }
}

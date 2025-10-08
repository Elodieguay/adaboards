import { Body, Controller, Get, Post, Req, Res, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import type { CreateUserDto, LoginUserDto } from "@trello/dtos";
import { JwtAuthGuard } from "./jwt-auth.guard";
import type { Response as ExpressResponse, Request as ExpressRequest } from 'express';


const isProd = process.env.NODE_ENV === 'production';
const cookieName = process.env.JWT_COOKIE_NAME || 'auth_token';

// Utilitaire cookie options
const cookieOpts = {
  httpOnly: true,
  secure: isProd,          
  sameSite: 'lax' as const,
  path: '/',
};

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}


    @Post('register')
    async register(@Body() payload: CreateUserDto, @Res({ passthrough: true }) res: ExpressResponse) {
    const {token, fullname}= await this.authService.register(payload); 
    res.cookie(cookieName, token, { ...cookieOpts, maxAge: 3600000 }); // 1h
    return { fullname };
    }

    @Post('login')
    async login(@Body() payload: LoginUserDto, @Res({ passthrough: true }) res: ExpressResponse) {
    const {token, fullname}= await this.authService.login(payload);
    res.cookie(cookieName, token, { ...cookieOpts, maxAge: 3600000 }); // 1h
    return { fullname };
    }

    @Post('logout')
    async logout(@Res({ passthrough: true }) res: ExpressResponse) {
    res.clearCookie(cookieName, { ...cookieOpts, maxAge: 0 });
    return { ok: true };
  }

    @UseGuards(JwtAuthGuard)
    @Get('me')
    me(@Req() req: any) {
    return req.user as { userId: string; email: string; fullname: string }    }

}
import { AuthService } from "./auth.service";
import type { CreateUserDto, LoginUserDto } from "@trello/dtos";
import type { Response as ExpressResponse } from 'express';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(payload: CreateUserDto, res: ExpressResponse): Promise<{
        fullname: string | undefined;
    }>;
    login(payload: LoginUserDto, res: ExpressResponse): Promise<{
        fullname: string | undefined;
    }>;
    logout(res: ExpressResponse): Promise<{
        ok: boolean;
    }>;
    me(req: any): {
        userId: string;
        email: string;
        fullname: string;
    };
}

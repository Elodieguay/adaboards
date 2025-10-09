import { JwtService } from '@nestjs/jwt';
import { User } from 'entities/user.entity';
import { UserService } from 'modules/user/user.service';
export declare class AuthService {
    private readonly users;
    private readonly jwt;
    constructor(users: UserService, jwt: JwtService);
    register(params: {
        fullname: string;
        email: string;
        password: string;
    }): Promise<{
        token: string;
        fullname: string | undefined;
    }>;
    validate(email: string, password: string): Promise<User>;
    login(payload: {
        email: string;
        password: string;
    }): Promise<{
        token: string;
        fullname: string | undefined;
    }>;
    signUser(user: User): string;
}

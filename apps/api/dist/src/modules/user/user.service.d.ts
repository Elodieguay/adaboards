import { EntityManager } from '@mikro-orm/core';
import { User } from 'entities/user.entity';
import type { CreateUserDto } from '@trello/dtos';
export declare class UserService {
    private readonly em;
    constructor(em: EntityManager);
    findUserByEmail(email: string): Promise<User | null>;
    createUser(payload: CreateUserDto): Promise<User>;
    findOneUser(userId: string): Promise<import("@mikro-orm/core").Loaded<User, never, "*", never> | null>;
}

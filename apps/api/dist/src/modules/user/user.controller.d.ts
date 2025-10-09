import { UserService } from './user.service';
import type { CreateUserDto } from '@trello/dtos';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    create(createUserDto: CreateUserDto): Promise<import("../../entities/user.entity").User>;
    findOne(email: string): Promise<import("../../entities/user.entity").User | null>;
}

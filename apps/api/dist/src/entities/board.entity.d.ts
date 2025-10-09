import { User } from './user.entity';
export declare class Board {
    id: string;
    title: string;
    owner: User;
    createdAt: Date;
    updatedAt?: Date;
}

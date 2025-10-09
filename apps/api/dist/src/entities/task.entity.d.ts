import { User } from './user.entity';
import type { TaskStatus } from '@trello/dtos';
import { Board } from './board.entity';
export declare class Task {
    id: string;
    title: string;
    status: TaskStatus;
    board: Board;
    assignee?: User | null;
    createdAt: Date;
}

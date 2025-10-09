import { TaskService } from './task.service';
import type { CreateTaskDto } from '@trello/dtos';
import type { JwtUser } from 'modules/auth/currentUser.decorator';
export declare class TaskController {
    private readonly service;
    constructor(service: TaskService);
    list(boardId: string, user: JwtUser): Promise<TaskSummary[]>;
    create(boardId: string, user: JwtUser, dto: CreateTaskDto): Promise<TaskSummary>;
    delete(taskId: string, user: JwtUser): Promise<{
        success: boolean;
    }>;
}

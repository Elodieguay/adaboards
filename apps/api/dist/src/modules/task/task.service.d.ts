import { EntityManager, EntityRepository } from '@mikro-orm/sqlite';
import { Task } from 'entities/task.entity';
import type { CreateTaskDto, TaskSummary } from '@trello/dtos';
export declare class TaskService {
    private readonly tasks;
    private readonly em;
    constructor(tasks: EntityRepository<Task>, em: EntityManager);
    private toSummary;
    private ensureBoardOwner;
    list(boardId: string, ownerId: string): Promise<TaskSummary[]>;
    create(boardId: string, ownerId: string, dto: CreateTaskDto): Promise<TaskSummary>;
    remove(taskId: string, ownerId: string): Promise<{
        success: boolean;
    }>;
}

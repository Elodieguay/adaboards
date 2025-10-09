import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { EntityManager, EntityRepository } from '@mikro-orm/sqlite';
import { InjectRepository } from '@mikro-orm/nestjs';
import { Task } from 'entities/task.entity';
import { Board } from 'entities/board.entity';
import { User } from 'entities/user.entity';
import type { CreateTaskDto, UpdateTaskDto, TaskSummary } from '@trello/dtos';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task) private readonly tasks: EntityRepository<Task>,
    private readonly em: EntityManager,
  ) {}

  private toSummary(t: Task): TaskSummary {
    return {
      id: t.id,
      title: t.title,
      status: t.status,
      createdAt: t.createdAt.toISOString(),
      boardId: (t.board as Board).id,
      assigneeId: t.assignee ? (t.assignee as User).id : null,
    };
  }

  /** vérifie que le board appartient bien au user */
  private async ensureBoardOwner(boardId: string, ownerId: string) {
    const board = await this.em.findOne(Board, { id: boardId }, { populate: ['owner'] });
    if (!board) throw new NotFoundException('Board not found');
    const currentOwnerId = (board.owner as User).id;
    if (currentOwnerId !== ownerId) throw new ForbiddenException('Not your board');
    return board;
  }

  async list(boardId: string, ownerId: string): Promise<TaskSummary[]> {
    await this.ensureBoardOwner(boardId, ownerId);
    const rows = await this.em.find(Task, { board: boardId }, { orderBy: { createdAt: 'desc' } });
    return rows.map((t) => this.toSummary(t));
  }

  async create(boardId: string, ownerId: string, dto: CreateTaskDto): Promise<TaskSummary> {
    const board = await this.ensureBoardOwner(boardId, ownerId);

    const task = this.em.create(Task, {
      title: dto.title,
      status: dto.status ?? 'todo',
      board,
      assignee: dto.assigneeId ? this.em.getReference(User, dto.assigneeId) : null,
    });

    await this.em.persistAndFlush(task);
    return this.toSummary(task);
  }

  // async update(taskId: string, ownerId: string, dto: UpdateTaskDto): Promise<TaskSummary> {
  //   const task = await this.em.findOne(taskId, { populate: ['board', 'assignee'] });
  //   if (!task) throw new NotFoundException('Task not found');

  //   const boardOwnerId = (task.board as Board).owner['id'];
  //   if (boardOwnerId !== ownerId) throw new ForbiddenException('Not your board');

  //   if (typeof dto.title === 'string' && dto.title.trim()) task.title = dto.title.trim();
  //   if (dto.status) task.status = dto.status;
  //   if (dto.assigneeId !== undefined) {
  //     task.assignee = dto.assigneeId ? this.em.getReference(User, dto.assigneeId) : null;
  //   }

  //   await this.em.flush();
  //   return this.toSummary(task);
  // }

  async remove(taskId: string, ownerId: string) {
    const task = await this.tasks.findOne(taskId, { populate: ['board'] });
    if (!task) throw new NotFoundException('Task not found');

    const boardOwnerId = (task.board as Board).owner['id'];
    if (boardOwnerId !== ownerId) throw new ForbiddenException('Not your board');

    await this.em.removeAndFlush(task);
    return { success: true };
  }
}

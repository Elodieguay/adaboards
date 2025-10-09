import { EntityManager } from '@mikro-orm/core';
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Board } from 'entities/board.entity';
import { User } from 'entities/user.entity';

@Injectable()
export class BoardService {
  constructor(private readonly em: EntityManager) {}

  async listByOwner(ownerId: string) {
    const boards = await this.em.find(
      Board,
      { owner: ownerId },
      { orderBy: { createdAt: 'desc' } },
    );
    return boards.map((b) => ({
      id: b.id,
      title: b.title,
      createdAt: b.createdAt.toISOString(),
      ownerId: (b.owner as User).id,
    }));
  }

  async create(ownerId: string, title: string) {
    const owner = this.em.getReference(User, ownerId);
    const board = this.em.create(Board, {
      title,
      owner,
      createdAt: new Date(),
    });
    await this.em.persistAndFlush(board);
    return {
      id: board.id,
      title: board.title,
      createdAt: board.createdAt.toISOString(),
      ownerId,
    };
  }

  async update(id: string, ownerId: string, title: string) {
    try {
      const board = await this.em.findOneOrFail(Board, { id, owner: ownerId });
      if (typeof title === 'string' && title.trim().length > 0) {
        board.title = title.trim();
      }
      await this.em.persistAndFlush(board);
      return {
        id: board.id,
        title: board.title,
        createdAt: board.createdAt.toISOString(),
        ownerId,
      };
    } catch (e) {
      throw new ForbiddenException('Not your board');
    }
  }

  async remove(id: string, ownerId: string) {
    try {
      const board = await this.em.findOneOrFail(Board, { id, owner: ownerId });
      await this.em.removeAndFlush(board);
      return { success: true };
    } catch (e) {
      throw new NotFoundException('Board not found');
    }
  }
}

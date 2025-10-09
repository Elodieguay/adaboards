import { EntityManager } from '@mikro-orm/sqlite';
import { Injectable } from '@nestjs/common';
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
    const owner = await this.em.getReference(User, ownerId);
    const board = this.em.create(Board, { title, owner, createdAt: new Date() });
    await this.em.persistAndFlush(board);
    return {
      id: board.id,
      title: board.title,
      createdAt: board.createdAt.toISOString(),
      ownerId,
    };
  }
}

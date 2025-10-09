import { Entity, Enum, ManyToOne, PrimaryKey, Property } from '@mikro-orm/core';
import { randomUUID } from 'crypto';
import { User } from './user.entity';
import type { TaskStatus } from '@trello/dtos';
import { Board } from './board.entity';

@Entity()
export class Task {
  @PrimaryKey({ type: 'text' })
  id: string = randomUUID();

  @Property({ type: 'text' })
  title!: string;

  @Enum({ items: () => ['todo', 'doing', 'done'], default: 'todo' })
  status: TaskStatus = 'todo';

  @ManyToOne(() => Board)
  board!: Board;

  @ManyToOne(() => User, { nullable: true })
  assignee?: User | null = null;

  @Property({ onCreate: () => new Date() })
  createdAt: Date = new Date();
}

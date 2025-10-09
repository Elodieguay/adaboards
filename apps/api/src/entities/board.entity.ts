// src/entities/board.entity.ts
import { Entity, PrimaryKey, Property, ManyToOne } from '@mikro-orm/core';
import { randomUUID } from 'crypto';
import { User } from './user.entity';

@Entity()
export class Board {
  @PrimaryKey({ type: 'text' })
  id: string = randomUUID();

  @Property({ type: 'text' })
  title!: string;

  @ManyToOne(() => User)
  owner!: User; 

  @Property({ onCreate: () => new Date() })
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date(), nullable: true })
  updatedAt?: Date;
}

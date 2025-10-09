import { Entity, PrimaryKey, Property } from '@mikro-orm/core';
import { randomUUID } from 'crypto';


@Entity()
export class User {
  @PrimaryKey({ type: 'text'})
  id: string = randomUUID();

  @Property({ type: 'text' })
  fullname?: string;

  @Property({ type: 'text' , unique: true })
  email!: string;

  @Property({ type: 'text' })
  password!: string;

 @Property({ onCreate: () => new Date(), nullable:true })
  createdAt: Date = new Date()
}
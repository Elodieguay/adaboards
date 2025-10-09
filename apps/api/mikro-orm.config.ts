import { defineConfig } from '@mikro-orm/sqlite';
import * as dotenv from 'dotenv';
import { Board } from 'entities/board.entity';
import { Task } from 'entities/task.entity';
import { User } from 'entities/user.entity';

dotenv.config();

const mikroOrmConfig = defineConfig({
  entities: [
    User, Board, Task
  ],
  entitiesTs: ['./src/entities'],
  dbName:process.env.DATABASE,
  debug: true,
  migrations: {
    path: './dist/src/migrations',
    pathTs: './src/migrations',
    allOrNothing: true,
    disableForeignKeys: false,
  },
});

export default mikroOrmConfig;

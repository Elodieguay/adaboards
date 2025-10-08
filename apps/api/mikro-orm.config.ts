import { defineConfig } from '@mikro-orm/sqlite';
import * as dotenv from 'dotenv';
import { User } from 'entities/user.entity';

dotenv.config();

const mikroOrmConfig = defineConfig({
  entities: [
    User,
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

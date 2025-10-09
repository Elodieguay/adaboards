import { Migration } from '@mikro-orm/migrations';

export class Migration20251007160843 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table \`user\` (\`id\` text not null, \`fullname\` text not null, \`email\` text not null, \`password\` text not null, \`created_at\` datetime null, primary key (\`id\`));`);
    this.addSql(`create unique index \`user_fullname_unique\` on \`user\` (\`fullname\`);`);
    this.addSql(`create unique index \`user_email_unique\` on \`user\` (\`email\`);`);
  }

}

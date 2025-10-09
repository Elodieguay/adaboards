"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20251009131020 = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20251009131020 extends migrations_1.Migration {
    async up() {
        this.addSql(`create table \`board\` (\`id\` text not null, \`title\` text not null, \`owner_id\` text not null, \`created_at\` datetime not null, \`updated_at\` datetime null, constraint \`board_owner_id_foreign\` foreign key(\`owner_id\`) references \`user\`(\`id\`) on update cascade, primary key (\`id\`));`);
        this.addSql(`create index \`board_owner_id_index\` on \`board\` (\`owner_id\`);`);
        this.addSql(`create table \`task\` (\`id\` text not null, \`title\` text not null, \`status\` text check (\`status\` in ('todo', 'doing', 'done')) not null default 'todo', \`board_id\` text not null, \`assignee_id\` text null, \`created_at\` datetime not null, constraint \`task_board_id_foreign\` foreign key(\`board_id\`) references \`board\`(\`id\`) on update cascade, constraint \`task_assignee_id_foreign\` foreign key(\`assignee_id\`) references \`user\`(\`id\`) on delete set null on update cascade, primary key (\`id\`));`);
        this.addSql(`create index \`task_board_id_index\` on \`task\` (\`board_id\`);`);
        this.addSql(`create index \`task_assignee_id_index\` on \`task\` (\`assignee_id\`);`);
        this.addSql(`drop index \`user_fullname_unique\`;`);
    }
}
exports.Migration20251009131020 = Migration20251009131020;
//# sourceMappingURL=Migration20251009131020.js.map
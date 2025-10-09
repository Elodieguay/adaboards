"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20251007160843 = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20251007160843 extends migrations_1.Migration {
    async up() {
        this.addSql(`create table \`user\` (\`id\` text not null, \`fullname\` text not null, \`email\` text not null, \`password\` text not null, \`created_at\` datetime null, primary key (\`id\`));`);
        this.addSql(`create unique index \`user_fullname_unique\` on \`user\` (\`fullname\`);`);
        this.addSql(`create unique index \`user_email_unique\` on \`user\` (\`email\`);`);
    }
}
exports.Migration20251007160843 = Migration20251007160843;
//# sourceMappingURL=Migration20251007160843.js.map
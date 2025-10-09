"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = void 0;
const core_1 = require("@mikro-orm/core");
const crypto_1 = require("crypto");
const user_entity_1 = require("./user.entity");
const board_entity_1 = require("./board.entity");
let Task = class Task {
    constructor() {
        this.id = (0, crypto_1.randomUUID)();
        this.status = 'todo';
        this.assignee = null;
        this.createdAt = new Date();
    }
};
exports.Task = Task;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'text' }),
    __metadata("design:type", String)
], Task.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Task.prototype, "title", void 0);
__decorate([
    (0, core_1.Enum)({ items: () => ['todo', 'doing', 'done'], default: 'todo' }),
    __metadata("design:type", Object)
], Task.prototype, "status", void 0);
__decorate([
    (0, core_1.ManyToOne)(() => board_entity_1.Board),
    __metadata("design:type", board_entity_1.Board)
], Task.prototype, "board", void 0);
__decorate([
    (0, core_1.ManyToOne)(() => user_entity_1.User, { nullable: true }),
    __metadata("design:type", Object)
], Task.prototype, "assignee", void 0);
__decorate([
    (0, core_1.Property)({ onCreate: () => new Date() }),
    __metadata("design:type", Date)
], Task.prototype, "createdAt", void 0);
exports.Task = Task = __decorate([
    (0, core_1.Entity)()
], Task);
//# sourceMappingURL=task.entity.js.map
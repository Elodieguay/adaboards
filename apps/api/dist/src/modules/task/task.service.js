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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const common_1 = require("@nestjs/common");
const sqlite_1 = require("@mikro-orm/sqlite");
const nestjs_1 = require("@mikro-orm/nestjs");
const task_entity_1 = require("../../entities/task.entity");
const board_entity_1 = require("../../entities/board.entity");
const user_entity_1 = require("../../entities/user.entity");
let TaskService = class TaskService {
    constructor(tasks, em) {
        this.tasks = tasks;
        this.em = em;
    }
    toSummary(t) {
        return {
            id: t.id,
            title: t.title,
            status: t.status,
            createdAt: t.createdAt.toISOString(),
            boardId: t.board.id,
            assigneeId: t.assignee ? t.assignee.id : null,
        };
    }
    async ensureBoardOwner(boardId, ownerId) {
        const board = await this.em.findOne(board_entity_1.Board, { id: boardId }, { populate: ['owner'] });
        if (!board)
            throw new common_1.NotFoundException('Board not found');
        const currentOwnerId = board.owner.id;
        if (currentOwnerId !== ownerId)
            throw new common_1.ForbiddenException('Not your board');
        return board;
    }
    async list(boardId, ownerId) {
        await this.ensureBoardOwner(boardId, ownerId);
        const rows = await this.em.find(task_entity_1.Task, { board: boardId }, { orderBy: { createdAt: 'desc' } });
        return rows.map((t) => this.toSummary(t));
    }
    async create(boardId, ownerId, dto) {
        const board = await this.ensureBoardOwner(boardId, ownerId);
        const task = this.em.create(task_entity_1.Task, {
            title: dto.title,
            status: dto.status ?? 'todo',
            board,
            assignee: dto.assigneeId ? this.em.getReference(user_entity_1.User, dto.assigneeId) : null,
        });
        await this.em.persistAndFlush(task);
        return this.toSummary(task);
    }
    async remove(taskId, ownerId) {
        const task = await this.tasks.findOne(taskId, { populate: ['board'] });
        if (!task)
            throw new common_1.NotFoundException('Task not found');
        const boardOwnerId = task.board.owner['id'];
        if (boardOwnerId !== ownerId)
            throw new common_1.ForbiddenException('Not your board');
        await this.em.removeAndFlush(task);
        return { success: true };
    }
};
exports.TaskService = TaskService;
exports.TaskService = TaskService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, nestjs_1.InjectRepository)(task_entity_1.Task)),
    __metadata("design:paramtypes", [sqlite_1.EntityRepository,
        sqlite_1.EntityManager])
], TaskService);
//# sourceMappingURL=task.service.js.map
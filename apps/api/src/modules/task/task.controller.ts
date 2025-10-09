import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'modules/auth/jwt-auth.guard';
import { TaskService } from './task.service';
import type { CreateTaskDto, UpdateTaskDto } from '@trello/dtos';
import { CurrentUser } from 'modules/auth/currentUser.decorator';
import type { JwtUser } from 'modules/auth/currentUser.decorator';


@UseGuards(JwtAuthGuard)
@Controller('boards/:boardId/')
export class TaskController {
  constructor(private readonly service: TaskService) {}

  // lister les tasks d’un board
  @Get('tasks')
  list(@Param('boardId') boardId: string, @CurrentUser() user: JwtUser) {
    return this.service.list(boardId, user.userId);
  }

  // créer une task dans un board
  @Post('tasks')
  create(
    @Param('boardId') boardId: string,
    @CurrentUser() user: JwtUser,
    @Body() dto: CreateTaskDto,
  ) {
    return this.service.create(boardId, user.userId, dto);
  }

  // // modifier une task
  // @Patch('tasks/:taskId')
  // update(
  //   @Param('taskId') taskId: string,
  //   @CurrentUser() user: JwtUser,
  //   @Body() dto: UpdateTaskDto,
  // ) {
  //   return this.service.update(taskId, user.userId, dto);
  // }

  // supprimer une task
  @Delete('tasks/:taskId')
  delete(@Param('taskId') taskId: string, @CurrentUser() user: JwtUser) {
    return this.service.remove(taskId, user.userId);
  }
}

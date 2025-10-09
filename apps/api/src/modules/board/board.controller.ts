import { Controller, Get, Post, Body, Req, UseGuards } from '@nestjs/common';
import { BoardService } from './board.service';
import type { CreateBoardDto } from '@trello/dtos';
import { JwtAuthGuard } from 'modules/auth/jwt-auth.guard';
import { CurrentUser} from 'modules/auth/currentUser.decorator';
import type { JwtUser } from 'modules/auth/currentUser.decorator';

@UseGuards(JwtAuthGuard)
@Controller('boards')
export class BoardController {
  constructor(private readonly boardService: BoardService) {}

  @Get()
  list(@CurrentUser() user: JwtUser) {
    return this.boardService.listByOwner(user.userId);
  }

  @Post()
  create(@CurrentUser() user: JwtUser, @Body() body: CreateBoardDto) {
    return this.boardService.create(user.userId, body.title);
  }
}

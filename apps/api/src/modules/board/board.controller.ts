import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  UseGuards,
  Patch,
  Delete,
  Param,
} from '@nestjs/common';
import { BoardService } from './board.service';
import type { CreateBoardDto, UpdateBoardDto } from '@trello/dtos';
import { JwtAuthGuard } from 'modules/auth/jwt-auth.guard';
import { CurrentUser } from 'modules/auth/currentUser.decorator';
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

  @Patch(':id')
  update(
    @Param('id') id: string,
    @CurrentUser() user: JwtUser,
    @Body() body: UpdateBoardDto,
  ) {
    return this.boardService.update(id, user.userId, body.title);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @CurrentUser() user: JwtUser) {
    return this.boardService.remove(id, user.userId);
  }
}

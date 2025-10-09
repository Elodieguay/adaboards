import { BoardService } from './board.service';
import type { CreateBoardDto } from '@trello/dtos';
import type { JwtUser } from 'modules/auth/currentUser.decorator';
export declare class BoardController {
    private readonly boardService;
    constructor(boardService: BoardService);
    list(user: JwtUser): Promise<{
        id: string;
        title: string;
        createdAt: string;
        ownerId: string;
    }[]>;
    create(user: JwtUser, body: CreateBoardDto): Promise<{
        id: string;
        title: string;
        createdAt: string;
        ownerId: string;
    }>;
}

export class CreateBoardDto {
  title!: string;
}
export interface BoardSummary {
  id: string;
  title: string;
  createdAt: string;
  ownerId: string;
}

export class UpdateBoardDto {
  title?: string;
}

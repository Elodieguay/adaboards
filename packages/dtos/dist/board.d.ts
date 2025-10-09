export declare class CreateBoardDto {
    title: string;
}
export interface BoardSummary {
    id: string;
    title: string;
    createdAt: string;
    ownerId: string;
}
export declare class UpdateBoardDto {
    title?: string;
}

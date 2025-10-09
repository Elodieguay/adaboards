export type TaskStatus = "todo" | "doing" | "done";
export type CreateTaskDto = {
    title: string;
    status: TaskStatus;
    assignee?: string;
};
export declare class UpdateTaskDto {
    title?: string;
    status?: TaskStatus;
    assigneeId?: string | null;
}
export type TaskSummary = {
    id: string;
    title: string;
    status: TaskStatus;
    createdAt: string;
    boardId: string;
    assigneeId: string | null;
};

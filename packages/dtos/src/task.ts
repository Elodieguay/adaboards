export type TaskStatus = "todo" | "doing" | "done";

export type CreateTaskDto = {
  title: string;
  status: TaskStatus;
  assignee?: string;
};

export class UpdateTaskDto {
  title?: string;
  status?: TaskStatus;
  assigneeId?: string | null;
}

// Pour les réponses côté front
export type TaskSummary = {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: string;
  boardId: string;
  assigneeId: string | null;
};

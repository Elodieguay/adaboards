import { CreateTaskDto, TaskSummary } from "@trello/dtos";
import { api } from "./apiClient";

export async function createTask(payload: CreateTaskDto) {
  return api.post("boards", { json: payload }).json<TaskSummary>();
}

export async function taskList() {
  return api.get("boards").json<TaskSummary[]>();
}

// export async function updateTask(id: string, updateBoard: UpdateBoardDto) {
//   console.log(updateBoard);

//   return api.patch(`boards/${id}`, { json: updateBoard }).json<BoardSummary>();
// }

export async function deleteTask(id: string) {
  return api.delete(`boards/${id}`).json<{ success: true }>();
}

import { BoardSummary, CreateBoardDto, UpdateBoardDto } from "@trello/dtos";
import { api } from "./apiClient";

export async function createBoard(payload: CreateBoardDto) {
  return api.post("boards", { json: payload }).json<BoardSummary>();
}

export async function boardList() {
  return api.get("boards").json<BoardSummary[]>();
}

export async function updateBoard(id: string, updateBoard: UpdateBoardDto) {
  console.log(updateBoard);

  return api.patch(`boards/${id}`, { json: updateBoard }).json<BoardSummary>();
}

export async function deleteBoard(id: string) {
  return api.delete(`boards/${id}`).json<{ success: true }>();
}

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Opts } from "../auth/query";
import { boardList, createBoard, deleteBoard, updateBoard } from "@/api/board";

const boardKeys = {
  list: () => ["boards", "list"] as const,
};

export const useCreateBoard = (options?: Opts) => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createBoard,
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: boardKeys.list() });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("The creation is failed:", error);
      options?.onError?.(error as Error);
    },
  });
};

export function useBoards() {
  return useQuery({ queryKey: boardKeys.list(), queryFn: boardList });
}

export const useUpdateBoard = (options?: Opts) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      updateOneBoard,
    }: {
      id: string;
      updateOneBoard: { title: string };
    }) => {
      console.log(id, updateOneBoard);

     return updateBoard(id, updateOneBoard);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: boardKeys.list() });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("The creation is failed:", error);
      options?.onError?.(error as Error);
    },
  });
};

export const useDeleteBoard = (options?: Opts) => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteBoard(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: boardKeys.list() });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("The creation is failed:", error);
      options?.onError?.(error as Error);
    },
  });
};

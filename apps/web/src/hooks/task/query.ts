import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Opts } from "../auth/query";
import { createTask, taskList } from "@/api/task";

const taskKeys = {
  list: () => ["tasks", "list"] as const,
};

export const useCreateTask = (options?: Opts) => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createTask,
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: taskKeys.list() });
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("The creation is failed:", error);
      options?.onError?.(error as Error);
    },
  });
};

export function useBoards() {
  return useQuery({ queryKey: taskKeys.list(), queryFn: taskList });
}

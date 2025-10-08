import { createUser, loginUser, logoutReq, meReq } from "@/api/auth";
import { useAuth } from "@/context/Auth.context";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AuthResponse } from "@trello/dtos";
import { useNavigate } from "react-router-dom";

export type Opts = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export const authKeys = {
  me: () => ['auth','me'] as const,
};

export function useMe() {
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: meReq,
    retry: false,        // 401 => pas authentifié
  });
}


export const useSignUp = (options?: Opts) => {
  const navigate = useNavigate();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createUser,
    onSuccess: async () => {
        await qc.invalidateQueries({ queryKey: authKeys.me() });
        const me = await qc.fetchQuery({ queryKey: authKeys.me(), queryFn: meReq });
        navigate(`/dashboard/${me.userId}`);
        options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("The creation is failed:", error);
      options?.onError?.(error as Error);
    },
  });
};

export const useSignIn = (options?: Opts) => {
  const navigate = useNavigate();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: loginUser,
    onSuccess: async () => {
        await qc.invalidateQueries({ queryKey: authKeys.me() });
        const me = await qc.fetchQuery({ queryKey: authKeys.me(), queryFn: meReq });
        navigate(`/dashboard/${me.userId}`);
        options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("The creation is failed:", error);
      options?.onError?.(error as Error);
    },
  });
};

export function useLogout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: logoutReq,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['auth','me'] }); // repasse en 401
    },
  });
}
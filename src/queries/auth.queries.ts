import type { IAuthRegister } from "@/interfaces/auth.interfaces";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { auth, setJwtToken } from "@/services";
import { userQueryKeys } from "./user.query";

export const useRegister = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: IAuthRegister) => {
      const token = await auth.register(data);
      if (token && typeof token === "string") {
        setJwtToken(token);
      }
      return token;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userQueryKeys.current });
    },
  });

  return {
    register: mutation.mutateAsync,
    loading: mutation.isPending,
    error: mutation.error,
    isError: mutation.isError,
  };
};

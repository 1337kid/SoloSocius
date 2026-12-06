import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteAccount } from "../api";

import { ApiError } from "@/lib/api/axios";

const errorMessage = (error: unknown, fallback: string) =>
  error instanceof ApiError ? error.message : fallback;

export function useDeleteAccount() {
  return useMutation({
    mutationFn: (password: string) => deleteAccount(password),
    onSuccess: () => {
      toast.success("Password verification successful");
    },
    onError: (error) => {
      toast.error(errorMessage(error, "Incorrect password"));
    }
  });
}

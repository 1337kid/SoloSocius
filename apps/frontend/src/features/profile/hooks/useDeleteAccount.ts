import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteAccount } from "../api";
import {  errorMessage } from "@/lib/api/axios";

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

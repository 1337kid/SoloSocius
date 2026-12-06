import { TriangleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useSession } from "@/features/auth/hooks/useSession";
import { useDeleteAccount } from "@/features/profile/hooks/useDeleteAccount";

import {
  DeleteAccountSchema,
  type DeleteAccountSchemaType,
} from "../../schemas";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export const DeleteAccountSection = () => {
  const { endSession } = useSession();
  const deleteAccount = useDeleteAccount();

  const form = useForm({
    resolver: zodResolver(DeleteAccountSchema),
    defaultValues: {
      password: "",
    },
  });

  async function onSubmit(values: DeleteAccountSchemaType) {
    try {
      await deleteAccount.mutateAsync(values.password);
      endSession();
    } catch {}
  }

  return (
    <>
      <span className="font-medium">Delete account</span>
      <Alert variant="destructive">
        <TriangleAlert />
        <AlertTitle>This cannot be undone</AlertTitle>
        <AlertDescription>
          Your posts, data, and follow relationships will be removed. Followers
          are notified over ActivityPub.
        </AlertDescription>
      </Alert>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <FieldGroup>
          <Controller
            control={form.control}
            name="password"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Current Password</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  autoComplete="password"
                  type="password"
                  placeholder="Enter your current password"
                  aria-invalid={fieldState.invalid}
                />
                <FieldError
                  errors={fieldState.error ? [fieldState.error] : []}
                />
              </Field>
            )}
          />

          <Button
            type="submit"
            variant="destructive"
            disabled={deleteAccount.isPending}
          >
            {deleteAccount.isPending ? (
              <Spinner data-icon="inline-start" />
            ) : null}
            {deleteAccount.isPending ? "Verifying…" : "Delete account"}
          </Button>
        </FieldGroup>
      </form>
    </>
  );
};

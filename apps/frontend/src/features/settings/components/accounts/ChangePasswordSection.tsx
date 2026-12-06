import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useChangePassword } from "../../hooks/useChangePassword";
import {
  ResetPasswordSchema,
  type ResetPasswordSchemaType,
} from "../../schemas";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export function ChangePasswordSection() {
  const form = useForm({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const changePassword = useChangePassword();

  async function onSubmit(values: ResetPasswordSchemaType) {
    try {
      await changePassword.mutateAsync({
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      });
    } catch {}
  }

  return (
    <>
      <span className="font-medium">Change your account password</span>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <FieldGroup>
          <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
            <Controller
              control={form.control}
              name="oldPassword"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Current Password</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    autoComplete="oldPassword"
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

            <Controller
              control={form.control}
              name="newPassword"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>New Password</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    autoComplete="newPassword"
                    placeholder="Enter your new password"
                    type="password"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldError
                    errors={fieldState.error ? [fieldState.error] : []}
                  />
                </Field>
              )}
            />
          </div>
          <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
            <Controller
              control={form.control}
              name="confirmPassword"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    autoComplete="confirmPassword"
                    type="password"
                    placeholder="Confirm your new password"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldError
                    errors={fieldState.error ? [fieldState.error] : []}
                  />
                </Field>
              )}
            />

            <Field>
              <FieldLabel className="max-sm:hidden">&#8203;</FieldLabel>
              <Button type="submit" disabled={changePassword.isPending}>
                {changePassword.isPending ? (
                  <Spinner data-icon="inline-start" />
                ) : null}
                {changePassword.isPending ? "Changing..." : "Change Password"}
              </Button>
            </Field>
          </div>
        </FieldGroup>
      </form>
    </>
  );
}

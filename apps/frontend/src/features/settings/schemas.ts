import { z } from "zod"

export const CreateRelaySchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  inboxUrl: z
    .string()
    .trim()
    .min(1, "Inbox URL is required")
    .regex(/^https?:\/\/\S+$/i, "Enter an http or https inbox URL"),
})

export const ResetPasswordSchema = z.object({
  oldPassword: z.string().min(8, "Password must be 8+ characters"),
  newPassword: z.string().min(8, "New password must be 8+ characters"),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
	error: "Your new passwords do not match",
	path: ["confirmPassword"]
})

export const DeleteAccountSchema = z.object({
  password: z.string().min(8, "Password must be 8+ characters")
})

export type CreateRelaySchemaType = z.infer<typeof CreateRelaySchema>
export type ResetPasswordSchemaType = z.infer<typeof ResetPasswordSchema>
export type DeleteAccountSchemaType = z.infer<typeof DeleteAccountSchema>
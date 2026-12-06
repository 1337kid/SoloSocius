"use client";

import { useState } from "react";
import { TriangleAlert } from "lucide-react";
import { toast } from "sonner";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { useSession } from "@/features/auth/hooks/useSession";
import { useDeleteAccount } from "@/features/profile/hooks/useDeleteAccount";
import { useFollowRequests } from "@/features/profile/hooks/useFollowRequests";
import { useProfileData } from "@/features/profile/hooks/useProfileData";
import { useChangePassword } from "@/features/settings/hooks/useChangePassword";
import { ChangePasswordSection } from "./accounts/ChangePasswordSection";

export function AccountSettings() {
  const { data: profileData } = useProfileData();
  const { isTogglingManualApproval, toggleManualApproval } =
    useFollowRequests();
  const [password, setPassword] = useState("");

  const deleteAccount = useDeleteAccount();
  const changePassword = useChangePassword();

  const { endSession } = useSession();

  async function handleDeleteAccount() {
    if (!password) {
      toast.error("Please enter your password.");
      return;
    }

    try {
      await deleteAccount.mutateAsync(password);
    } catch {
      toast.error(
        "Failed to delete account. Check your password and try again.",
      );
      return;
    }

    endSession();
  }

  return (
    <section data-slot="settings-panel">
      <FieldGroup>
        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel htmlFor="manual-approval">
              Manually approve followers
            </FieldLabel>
            <FieldDescription>
              New followers stay pending until you approve them.
            </FieldDescription>
          </FieldContent>
          <Switch
            id="manual-approval"
            checked={profileData?.manuallyApprovesFollowers ?? false}
            onCheckedChange={() => toggleManualApproval()}
            disabled={isTogglingManualApproval}
          />
        </Field>
      </FieldGroup>

      <hr className="my-2" />

      <ChangePasswordSection />

      <hr className="my-2" />
      <span className="font-medium">Delete account</span>
      <Alert variant="destructive">
        <TriangleAlert />
        <AlertTitle>This cannot be undone</AlertTitle>
        <AlertDescription>
          Your posts, data, and follow relationships will be removed. Followers
          are notified over ActivityPub.
        </AlertDescription>
      </Alert>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void handleDeleteAccount();
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="confirm-password">Password</FieldLabel>
            <Input
              id="confirm-password"
              type="password"
              placeholder="Your password"
              value={password}
              autoComplete="current-password"
              onChange={(event) => setPassword(event.target.value)}
            />
          </Field>
          <Button
            type="submit"
            variant="destructive"
            disabled={deleteAccount.isPending || !password}
          >
            {deleteAccount.isPending ? (
              <Spinner data-icon="inline-start" />
            ) : null}
            {deleteAccount.isPending ? "Verifying…" : "Delete account"}
          </Button>
        </FieldGroup>
      </form>
    </section>
  );
}

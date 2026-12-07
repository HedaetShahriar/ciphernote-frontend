"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { useToast } from "@/components/toast";
import {
  Button,
  FormActions,
  FormError,
  PasswordField,
  SectionCard,
  TextField,
} from "@/components/ui-kit";
import { api, getErrorMessage, getFieldErrors } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { validateEmail, validatePassword } from "@/lib/validation";
import type { User } from "@/lib/types";

export function AccessForm({
  user,
  onSaved,
}: {
  user: User;
  onSaved: (user: User) => void;
}) {
  const router = useRouter();
  const { logout } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState(user.email);
  const [newPassword, setNewPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const normalizedEmail = email.trim().toLowerCase();
  const emailChanged = normalizedEmail !== user.email;
  const passwordChanged = newPassword.length > 0;
  const credentialsChanged = emailChanged || passwordChanged;

  const saveAccess = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    const errors: Record<string, string> = {};

    if (emailChanged) {
      const emailError = validateEmail(normalizedEmail);
      if (emailError) errors.email = emailError;
    }

    if (passwordChanged) {
      const passwordError = validatePassword(newPassword);
      if (passwordError) errors.password = passwordError;
    }

    if (credentialsChanged && !currentPassword) {
      errors.currentPassword = "Confirm your current password to continue.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSaving(true);

    try {
      const saved = await api.users.update(user.id, {
        ...(emailChanged ? { email: normalizedEmail } : {}),
        ...(passwordChanged ? { password: newPassword } : {}),
        currentPassword,
      });

      if (passwordChanged) {
        toast({
          title: "Password changed",
          description:
            "All sessions were revoked. Sign in again with your new password.",
          tone: "success",
        });
        await logout();
        router.replace("/");
        return;
      }

      onSaved(saved);
      setEmail(saved.email);
      setNewPassword("");
      setCurrentPassword("");
      toast({
        title: "Email updated",
        description: "Your sign-in email is current.",
        tone: "success",
      });
    } catch (saveError) {
      setFieldErrors(getFieldErrors(saveError));
      setError(getErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <SectionCard
      title="Sign-in details"
      description="Update your email or password. Confirm with your current password."
    >
      <form onSubmit={saveAccess} noValidate className="grid gap-5">
        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={fieldErrors.email}
          autoComplete="email"
          spellCheck={false}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <PasswordField
            label="New password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            placeholder="Leave blank to keep current"
            error={fieldErrors.password}
            autoComplete="new-password"
            hint="At least 8 characters."
          />

          <PasswordField
            label="Current password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            placeholder="Confirm it's you"
            error={fieldErrors.currentPassword}
            autoComplete="current-password"
            hint="Required to change email or password."
          />
        </div>

        <div className="rounded-xl border border-line bg-paper px-3.5 py-3 text-[11.5px] leading-5 text-ink-soft">
          Changing your password signs out your other devices.
        </div>

        <FormError message={error} />

        <FormActions
          hint={
            credentialsChanged ? "Unsaved sign-in changes" : "No changes"
          }
        >
          <Button type="submit" loading={saving} disabled={!credentialsChanged}>
            Update access
          </Button>
        </FormActions>
      </form>
    </SectionCard>
  );
}

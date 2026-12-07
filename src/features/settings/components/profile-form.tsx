"use client";

import { useState } from "react";

import { InterestsInput } from "@/components/interests-input";
import { useToast } from "@/components/toast";
import {
  Button,
  FormActions,
  FormError,
  SectionCard,
  TextField,
} from "@/components/ui-kit";
import { api, getErrorMessage, getFieldErrors } from "@/lib/api";
import { pluralize } from "@/lib/format";
import {
  areStringArraysEqual,
  validateName,
} from "@/lib/validation";
import type { User } from "@/lib/types";

export function ProfileForm({
  user,
  onSaved,
}: {
  user: User;
  onSaved: (user: User) => void;
}) {
  const { toast } = useToast();
  const [name, setName] = useState(user.name);
  const [interests, setInterests] = useState(user.interests);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const normalizedName = name.trim();
  const changed =
    normalizedName !== user.name ||
    !areStringArraysEqual(interests, user.interests);

  const saveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    const nameError = validateName(normalizedName);
    if (nameError) {
      setFieldErrors({ name: nameError });
      return;
    }

    setSaving(true);

    try {
      const saved = await api.users.update(user.id, {
        name: normalizedName,
        interests,
      });
      onSaved(saved);
      setName(saved.name);
      setInterests(saved.interests);
      toast({
        title: "Profile updated",
        description: "Your profile was saved.",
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
    <SectionCard title="Profile" description="Your name and interests.">
      <form onSubmit={saveProfile} noValidate className="grid gap-5">
        <TextField
          label="Full name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          error={fieldErrors.name}
          autoComplete="name"
          maxLength={100}
        />

        <InterestsInput
          value={interests}
          onChange={setInterests}
          error={fieldErrors.interests}
          hint="Add up to 20 interests."
        />

        <FormError message={error} />

        <FormActions
          hint={`${pluralize(interests.length, "interest")} selected`}
        >
          <Button type="submit" loading={saving} disabled={!changed}>
            Save profile
          </Button>
        </FormActions>
      </form>
    </SectionCard>
  );
}

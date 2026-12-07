"use client";

import {
  IconCheck,
  IconInfoCircle,
  IconShield,
  IconUser,
} from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";

import { InterestsInput } from "@/components/interests-input";
import {
  Button,
  FormError,
  Modal,
  PasswordField,
  TextField,
  cn,
} from "@/components/ui-kit";
import { api, getErrorMessage, getFieldErrors } from "@/lib/api";
import {
  areStringArraysEqual,
  validateEmail,
  validateName,
  validatePassword,
} from "@/lib/validation";
import type { Role, User } from "@/lib/types";

const ROLE_OPTIONS = [
  {
    value: "User",
    label: "User",
    description: "Own notes and public journal posts.",
    icon: IconUser,
  },
  {
    value: "Admin",
    label: "Admin",
    description: "Manage members and read every note.",
    icon: IconShield,
  },
] as const;

export function UserFormModal({
  editingUser,
  currentUser,
  onClose,
  onSaved,
}: {
  editingUser: User | null;
  currentUser: User;
  onClose: () => void;
  onSaved: (user: User, mode: "create" | "edit") => void;
}) {
  const isEdit = Boolean(editingUser);
  const isSelf = editingUser?.id === currentUser.id;

  const [name, setName] = useState(editingUser?.name ?? "");
  const [email, setEmail] = useState(editingUser?.email ?? "");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>(editingUser?.role ?? "User");
  const [interests, setInterests] = useState<string[]>(
    editingUser?.interests ?? [],
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();
  const roleChanged = isEdit && role !== editingUser?.role;
  const isDemoting =
    !isSelf &&
    isEdit &&
    editingUser?.role === "Admin" &&
    role === "User";

  const hasChanges = isEdit
    ? normalizedName !== editingUser?.name ||
      (!isSelf && normalizedEmail !== editingUser?.email) ||
      (!isSelf && role !== editingUser?.role) ||
      password.length > 0 ||
      !areStringArraysEqual(interests, editingUser?.interests ?? [])
    : true;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const nextErrors: Record<string, string> = {};
    const nameError = validateName(normalizedName);
    if (nameError) nextErrors.name = nameError;

    if (!isSelf) {
      const emailError = validateEmail(
        normalizedEmail,
        "Enter an email address.",
      );
      if (emailError) nextErrors.email = emailError;
    }

    const passwordError = validatePassword(password, {
      required: !isEdit,
      requiredMessage: "Set a password for this member.",
    });
    if (passwordError) nextErrors.password = passwordError;

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSaving(true);

    try {
      if (!isEdit) {
        const created = await api.users.create({
          name: normalizedName,
          email: normalizedEmail,
          password,
          role,
          interests,
        });
        onSaved(created, "create");
      } else if (editingUser) {
        const saved = await api.users.update(editingUser.id, {
          name: normalizedName,
          ...(isSelf ? {} : { email: normalizedEmail, role }),
          ...(password ? { password } : {}),
          interests,
        });
        onSaved(saved, "edit");
      }
    } catch (submitError) {
      setFieldErrors(getFieldErrors(submitError));
      setFormError(getErrorMessage(submitError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={isEdit ? "Edit member" : "Add a member"}
      description={
        isEdit
          ? "Update this member's profile and access level."
          : "Create a member account and choose their access level."
      }
      size="lg"
      footer={
        <div className="flex items-center justify-between gap-3">
          <p className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground sm:block">
            {isEdit
              ? roleChanged
                ? "Role changes revoke access tokens"
                : "Changes apply immediately"
              : "Passwords are hashed"}
          </p>
          <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              form="user-form"
              loading={saving}
              disabled={!hasChanges}
            >
              {isEdit ? "Save changes" : "Create member"}
            </Button>
          </div>
        </div>
      }
    >
      <form
        id="user-form"
        onSubmit={handleSubmit}
        noValidate
        className="grid gap-5"
      >
        {isSelf ? (
          <div className="flex gap-3 rounded-xl border border-line bg-paper px-3.5 py-3 text-[12px] leading-5 text-ink-soft">
            <IconInfoCircle
              size={16}
              stroke={1.7}
              className="mt-0.5 shrink-0 text-forest"
            />
            <p>
              You can edit your name and interests here. Email and password
              changes are in{" "}
              <Link
                href="/workspace/settings"
                className="font-medium text-forest underline underline-offset-4"
              >
                Settings
              </Link>
              .
            </p>
          </div>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ada Lovelace"
            error={fieldErrors.name}
            autoComplete="off"
            maxLength={100}
            autoFocus
            data-dialog-autofocus
          />

          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="ada@example.com"
            error={fieldErrors.email}
            disabled={isSelf}
            hint={
              isSelf
                ? "Manage this in Settings."
                : "This is the member's sign-in email."
            }
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        {isSelf ? (
          <div className="flex gap-3 rounded-xl border border-line bg-paper px-3.5 py-3 text-[12px] leading-5 text-ink-soft">
            <IconInfoCircle
              size={16}
              stroke={1.7}
              className="mt-0.5 shrink-0 text-forest"
            />
            <p>
              Password changes are managed in Settings. Use the form there to
              confirm your current password.
            </p>
          </div>
        ) : (
          <PasswordField
            label={isEdit ? "New password" : "Password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={
              isEdit ? "Leave blank to keep current" : "At least 8 characters"
            }
            error={fieldErrors.password}
            hint={
              isEdit
                ? "Optional. Changing it revokes this member's refresh sessions."
                : "At least 8 characters. They can change it after signing in."
            }
            autoComplete="new-password"
          />
        )}

        <fieldset className="grid gap-2.5">
          <legend className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Access level
          </legend>
          <div
            role="radiogroup"
            aria-label="Member role"
            className="grid gap-2.5 sm:grid-cols-2"
          >
            {ROLE_OPTIONS.map((option) => {
              const selected = role === option.value;
              const Icon = option.icon;

              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={isSelf || saving}
                  onClick={() => setRole(option.value)}
                  className={cn(
                    "group relative flex min-h-[5.75rem] items-start gap-3 rounded-xl border p-3.5 text-left transition-[border-color,background-color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-60",
                    selected
                      ? "border-forest/30 bg-sage-soft/65"
                      : "border-line bg-card hover:border-line-strong hover:bg-paper",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-full transition-colors",
                      selected
                        ? "bg-forest text-lime"
                        : "bg-paper text-forest group-hover:bg-sage-soft",
                    )}
                  >
                    <Icon size={17} stroke={1.8} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="text-[13px] font-semibold text-ink">
                        {option.label}
                      </span>
                      {selected ? (
                        <IconCheck
                          size={13}
                          stroke={2}
                          className="text-forest"
                        />
                      ) : null}
                    </span>
                    <span className="mt-1 block text-[11.5px] leading-5 text-muted-foreground">
                      {option.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {isSelf ? (
            <p className="text-xs leading-5 text-muted-foreground">
              Your role cannot be changed from this form.
            </p>
          ) : isDemoting ? (
            <p className="flex gap-2 rounded-xl border border-danger/15 bg-danger-soft px-3 py-2.5 text-[11.5px] leading-5 text-danger">
              <IconInfoCircle
                size={15}
                stroke={1.8}
                className="mt-0.5 shrink-0"
              />
              Demoting this member removes admin-only access immediately and
              revokes their current access tokens.
            </p>
          ) : (
            <p className="text-xs leading-5 text-muted-foreground">
              {role === "Admin"
                ? "Admins can manage members, view every note, and open the interests view."
                : "Users can manage their own notes and publish public journal posts."}
            </p>
          )}
        </fieldset>

        <InterestsInput
          value={interests}
          onChange={setInterests}
          error={fieldErrors.interests}
          hint="Add up to 20 interests."
        />

        <FormError message={formError} />
      </form>
    </Modal>
  );
}

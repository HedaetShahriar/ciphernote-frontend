"use client";

import { IconArrowRight } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { InterestsInput } from "@/components/interests-input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Button,
  FormError,
  PasswordField,
  TextField,
} from "@/components/ui-kit";
import { getErrorMessage, getFieldErrors } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { validateEmail, validateName, validatePassword } from "@/lib/validation";

export type AuthMode = "login" | "register";

const DEMO_ACCOUNTS = [
  {
    id: "admin",
    label: "Admin",
    email: "admin@ciphernote.local",
    password: "AdminDemo123!",
  },
  {
    id: "user",
    label: "User",
    email: "alice@ciphernote.local",
    password: "UserDemo123!",
  },
] as const;

export function AuthForm({
  mode,
  onModeChange,
}: {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
}) {
  const router = useRouter();
  const { login, register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const next: Record<string, string> = {};

    if (mode === "register") {
      const nameError = validateName(name);
      if (nameError) next.name = nameError;
    }

    const emailError = validateEmail(email);
    if (emailError) next.email = emailError;

    const passwordError = validatePassword(password);
    if (passwordError) next.password = passwordError;

    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!validate()) return;

    setSubmitting(true);

    try {
      if (mode === "login") {
        await login({ email: email.trim(), password });
      } else {
        await register({
          name: name.trim(),
          email: email.trim(),
          password,
          interests,
        });
      }

      router.push("/workspace/notes");
    } catch (submitError) {
      setFieldErrors(getFieldErrors(submitError));
      setFormError(getErrorMessage(submitError));
    } finally {
      setSubmitting(false);
    }
  };

  const handleModeChange = (nextMode: AuthMode) => {
    setPassword("");
    setFieldErrors({});
    setFormError(null);
    onModeChange(nextMode);
  };

  const fillDemoAccount = (account: (typeof DEMO_ACCOUNTS)[number]) => {
    setEmail(account.email);
    setPassword(account.password);
    setFieldErrors({});
    setFormError(null);
  };

  return (
    <div className="animate-rise">
      <h2 className="text-[1.85rem] font-semibold leading-[0.98] tracking-[-0.045em] text-cream sm:text-[2.5rem]">
        {mode === "login" ? "Welcome back." : "Create your account."}
      </h2>
      <p className="mt-3 text-sm leading-6 text-cream/55">
        {mode === "login"
          ? "Sign in to open your notes and journal."
          : "Create an account to get started."}
      </p>

      <Tabs
        value={mode}
        onValueChange={(value) => handleModeChange(value as AuthMode)}
        className="mt-5 sm:mt-7"
      >
        <TabsList className="grid h-11 w-full grid-cols-2 rounded-full border border-cream/12 bg-cream/[0.045] p-1">
          <TabsTrigger
            value="login"
            className="h-full rounded-full px-3 text-[13px] font-medium text-cream/65 transition-colors hover:bg-cream/[0.06] hover:text-cream data-[state=active]:bg-cream! data-[state=active]:text-forest! data-[state=active]:shadow-none!"
          >
            Sign in
          </TabsTrigger>
          <TabsTrigger
            value="register"
            className="h-full rounded-full px-3 text-[13px] font-medium text-cream/65 transition-colors hover:bg-cream/[0.06] hover:text-cream data-[state=active]:bg-cream! data-[state=active]:text-forest! data-[state=active]:shadow-none!"
          >
            Create account
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <FormError message={formError} dark className="mt-4" />

      {mode === "login" ? (
        <div className="mt-4 rounded-2xl border border-cream/10 bg-cream/[0.045] p-3">
          <div className="flex items-center justify-between gap-3 px-1">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/45">
              Demo access
            </p>
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-cream/30">
              Seeded
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {DEMO_ACCOUNTS.map((account) => (
              <button
                key={account.id}
                type="button"
                onClick={() => fillDemoAccount(account)}
                aria-label={`Fill ${account.label} demo credentials for ${account.email}`}
                className="group flex min-w-0 items-center justify-between gap-2 rounded-xl border border-cream/10 bg-cream/[0.035] px-3 py-2 text-left transition-colors hover:border-lime/35 hover:bg-cream/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime/40"
              >
                <span className="min-w-0">
                  <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-cream/40">
                    {account.label}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-cream/65">
                    {account.email}
                  </span>
                </span>
                <IconArrowRight
                  size={13}
                  stroke={1.8}
                  className="shrink-0 text-cream/35 transition-transform group-hover:translate-x-0.5"
                />
              </button>
            ))}
          </div>
          <p className="mt-2 px-1 text-[10.5px] leading-4 text-cream/35">
            Fills the seeded demo credentials; you can still edit them.
          </p>
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-4 grid gap-3 sm:mt-5 sm:gap-4"
      >
        {mode === "register" ? (
          <TextField
            dark
            label="Full name"
            placeholder="Ada Lovelace"
            value={name}
            onChange={(event) => setName(event.target.value)}
            error={fieldErrors.name}
            autoComplete="name"
            maxLength={100}
          />
        ) : null}

        <TextField
          dark
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={fieldErrors.email}
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
        />

        <PasswordField
          dark
          label="Password"
          placeholder={
            mode === "login" ? "Your password" : "At least 8 characters"
          }
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={fieldErrors.password}
          autoComplete={
            mode === "login" ? "current-password" : "new-password"
          }
        />

        {mode === "register" ? (
          <InterestsInput
            dark
            value={interests}
            onChange={setInterests}
            error={fieldErrors.interests}
            hint="Optional. Add up to 20."
            suggestions={["reading", "chess", "design", "music", "security"]}
          />
        ) : null}

        <Button
          type="submit"
          variant="accent"
          size="lg"
          className="mt-1 w-full justify-between"
          loading={submitting}
          iconRight={<IconArrowRight size={18} stroke={1.8} />}
        >
          {mode === "login" ? "Sign in" : "Create account"}
        </Button>
      </form>
    </div>
  );
}

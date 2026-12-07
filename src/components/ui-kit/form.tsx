"use client";

import { IconEye, IconEyeOff } from "@tabler/icons-react";
import { useId, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const labelBase =
  "font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground";

const fieldBase =
  "h-12 rounded-xl border-input/80 bg-card px-3.5 py-3 text-[15px] text-ink shadow-none transition-[border-color,box-shadow,background-color] duration-200 focus-visible:border-primary/45 focus-visible:ring-4 focus-visible:ring-primary/[0.06] md:text-[15px]";

const fieldDark =
  "border-cream/15 bg-cream/[0.045] text-cream placeholder:text-cream/55 focus-visible:border-lime/60 focus-visible:ring-lime/[0.06]";

interface TextFieldProps
  extends Omit<React.ComponentProps<"input">, "className"> {
  label: string;
  error?: string;
  hint?: string;
  dark?: boolean;
  trailing?: React.ReactNode;
  className?: string;
  inputClassName?: string;
}

export function TextField({
  label,
  error,
  hint,
  dark = false,
  trailing,
  className,
  inputClassName,
  id,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;

  return (
    <div className={cn("grid gap-2", className)}>
      <Label
        htmlFor={inputId}
        className={cn(labelBase, dark && "text-cream/55")}
      >
        {label}
      </Label>
      <div className="relative">
        <Input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? helperId : undefined}
          className={cn(
            fieldBase,
            dark && fieldDark,
            error &&
              !dark &&
              "border-destructive/60 focus-visible:border-destructive focus-visible:ring-destructive/[0.08]",
            error && dark && "border-[#e9957f]/60 focus-visible:border-[#e9957f]",
            trailing && "pr-12",
            inputClassName,
          )}
          {...props}
        />
        {trailing ? (
          <div className="absolute inset-y-0 right-2 flex items-center">
            {trailing}
          </div>
        ) : null}
      </div>
      {error ? (
        <p
          id={helperId}
          className={cn(
            "text-xs leading-5",
            dark ? "text-[#ffb8a5]" : "text-destructive",
          )}
        >
          {error}
        </p>
      ) : hint ? (
        <p
          id={helperId}
          className={cn(
            "text-xs leading-5",
            dark ? "text-cream/55" : "text-muted-foreground",
          )}
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}

interface TextAreaFieldProps
  extends Omit<React.ComponentProps<"textarea">, "className"> {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  textAreaClassName?: string;
}

export function TextAreaField({
  label,
  error,
  hint,
  className,
  textAreaClassName,
  id,
  ...props
}: TextAreaFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;

  return (
    <div className={cn("grid gap-2", className)}>
      <Label htmlFor={inputId} className={labelBase}>
        {label}
      </Label>
      <Textarea
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? helperId : undefined}
        className={cn(
          fieldBase,
          "h-auto min-h-32 resize-y leading-6",
          error &&
            "border-destructive/60 focus-visible:border-destructive focus-visible:ring-destructive/[0.08]",
          textAreaClassName,
        )}
        {...props}
      />
      {error ? (
        <p id={helperId} className="text-xs leading-5 text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={helperId} className="text-xs leading-5 text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type PasswordFieldProps = Omit<TextFieldProps, "type" | "trailing">;

export function PasswordField({ label, dark, ...props }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      {...props}
      label={label}
      dark={dark}
      type={visible ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Hide password" : "Show password"}
          className={cn(
            "grid size-8 place-items-center rounded-full transition-colors",
            dark
              ? "text-cream/55 hover:bg-cream/10 hover:text-cream"
              : "text-muted-foreground hover:bg-muted hover:text-ink",
          )}
        >
          {visible ? (
            <IconEyeOff size={17} stroke={1.6} />
          ) : (
            <IconEye size={17} stroke={1.6} />
          )}
        </button>
      }
    />
  );
}

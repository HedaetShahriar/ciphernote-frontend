"use client";

import { IconPlus, IconX } from "@tabler/icons-react";
import { useId, useRef, useState } from "react";

import { cn } from "./ui-kit";

const DEFAULT_SUGGESTIONS = [
  "reading",
  "chess",
  "design",
  "music",
  "security",
  "typescript",
  "gaming",
  "writing",
  "photography",
  "hiking",
];

interface InterestsInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  dark?: boolean;
  error?: string;
  hint?: string;
  max?: number;
  suggestions?: string[];
}

export function InterestsInput({
  value,
  onChange,
  dark = false,
  error,
  hint,
  max = 20,
  suggestions = DEFAULT_SUGGESTIONS,
}: InterestsInputProps) {
  const [draft, setDraft] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const generatedId = useId();
  const inputId = `interests-${generatedId}`;
  const helperId = `${inputId}-helper`;

  const addInterests = (raw: string) => {
    const additions = raw
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);

    if (additions.length === 0) return;

    const next = [...value];

    for (const addition of additions) {
      if (addition.length > 50) {
        setLocalError("Interests must be 50 characters or fewer.");
        return;
      }
      if (next.includes(addition)) continue;
      if (next.length >= max) {
        setLocalError(`You can add up to ${max} interests.`);
        return;
      }
      next.push(addition);
    }

    setLocalError(null);
    setDraft("");
    onChange(next);
  };

  const removeInterest = (interest: string) => {
    setLocalError(null);
    onChange(value.filter((item) => item !== interest));
  };

  const remaining = suggestions.filter((item) => !value.includes(item)).slice(0, 7);

  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={inputId} className={cn("font-mono text-[10px] font-medium uppercase tracking-[0.18em]", dark ? "text-cream/55" : "text-muted-foreground")}>
          Interests
        </label>
        <span className={cn("font-mono text-[9px] tracking-[0.14em]", dark ? "text-cream/55" : "text-muted-foreground")}>
          {value.length} / {max}
        </span>
      </div>

      <div
        className={cn(
          "flex min-h-[3.1rem] flex-wrap items-center gap-1.5 rounded-xl border px-2.5 py-2 transition-[border-color,box-shadow] duration-200 focus-within:ring-4",
          dark
            ? "border-cream/15 bg-cream/[0.045] focus-within:border-lime/70 focus-within:ring-lime/[0.08]"
            : "border-line-strong/80 bg-paper-raised focus-within:border-forest/60 focus-within:ring-forest/[0.08]",
          error || localError
            ? dark
              ? "border-[#e9957f]/60"
              : "border-danger/60"
            : null,
        )}
        onClick={() => inputRef.current?.focus()}
      >
        {value.map((interest) => (
          <span
            key={interest}
            className={cn(
              "inline-flex items-center gap-1 rounded-full py-1 pl-2.5 pr-1.5 text-[12px]",
              dark ? "bg-cream/10 text-cream/85" : "bg-sage-soft text-forest",
            )}
          >
            {interest}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                removeInterest(interest);
              }}
              aria-label={`Remove ${interest}`}
              className={cn(
                "grid size-4 place-items-center rounded-full transition-colors",
                dark ? "text-cream/55 hover:bg-cream/10 hover:text-cream" : "text-forest/50 hover:bg-forest/10 hover:text-forest",
              )}
            >
              <IconX size={10} stroke={2} />
            </button>
          </span>
        ))}

        <input
          ref={inputRef}
          id={inputId}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === ",") {
              event.preventDefault();
              addInterests(draft);
            } else if (event.key === "Backspace" && draft === "" && value.length > 0) {
              removeInterest(value[value.length - 1]);
            }
          }}
          onBlur={() => addInterests(draft)}
          aria-invalid={Boolean(error || localError)}
          aria-describedby={error || localError || hint ? helperId : undefined}
          placeholder={value.length === 0 ? "Type an interest, then press Enter" : "Add another…"}
          className={cn(
            "min-w-[9rem] flex-1 border-0 bg-transparent px-1 py-1 text-[13px] outline-none",
            dark ? "text-cream placeholder:text-cream/55" : "text-ink placeholder:text-muted-foreground",
          )}
        />
      </div>

      {remaining.length > 0 ? (
        <div
          className="no-scrollbar flex gap-1.5 overflow-x-auto pt-0.5 sm:flex-wrap sm:overflow-visible"
          role="group"
          aria-label="Suggested interests"
        >
          {remaining.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => {
                addInterests(suggestion);
                inputRef.current?.focus();
              }}
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] transition-colors",
                dark
                  ? "border-cream/10 text-cream/55 hover:border-cream/25 hover:text-cream/80"
                  : "border-line text-muted-foreground hover:border-line-strong hover:text-ink",
              )}
            >
              <IconPlus size={9} stroke={2} />
              {suggestion}
            </button>
          ))}
        </div>
      ) : null}

      {error || localError ? (
        <p id={helperId} className={cn("text-xs leading-5", dark ? "text-[#ffb8a5]" : "text-danger")}>
          {error || localError}
        </p>
      ) : hint ? (
        <p id={helperId} className={cn("text-xs leading-5", dark ? "text-cream/55" : "text-muted-foreground")}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

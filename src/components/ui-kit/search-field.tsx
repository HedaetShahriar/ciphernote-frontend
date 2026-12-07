import { IconSearch, IconX } from "@tabler/icons-react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

export function SearchField({
  value,
  onChange,
  onClear,
  placeholder,
  ariaLabel,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  placeholder: string;
  ariaLabel: string;
  className?: string;
}) {
  return (
    <InputGroup
      className={cn(
        "h-10 w-full rounded-full border-line-strong/80 bg-paper-raised sm:max-w-xs",
        className,
      )}
    >
      <InputGroupAddon align="inline-start">
        <IconSearch size={15} stroke={1.8} />
      </InputGroupAddon>
      <InputGroupInput
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="text-[13px]"
      />
      {value ? (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label="Clear filter"
            onClick={() => {
              onChange("");
              onClear?.();
            }}
          >
            <IconX size={13} stroke={1.8} />
          </InputGroupButton>
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  );
}

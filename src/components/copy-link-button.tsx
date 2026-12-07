"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useEffect, useState } from "react";

import { Button, type ButtonProps } from "@/components/ui-kit";

interface CopyLinkButtonProps
  extends Omit<
    ButtonProps,
    "children" | "iconLeft" | "loading" | "onClick"
  > {
  path: string;
  label?: string;
  copiedLabel?: string;
  onCopied?: () => void;
  onCopyError?: () => void;
}

export function CopyLinkButton({
  path,
  label = "Copy link",
  copiedLabel = "Copied",
  onCopied,
  onCopyError,
  ...buttonProps
}: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;

    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyLink = async () => {
    try {
      const url = new URL(path, window.location.origin).toString();
      await navigator.clipboard.writeText(url);
      setCopied(true);
      onCopied?.();
    } catch {
      setCopied(false);
      onCopyError?.();
    }
  };

  return (
    <Button
      {...buttonProps}
      onClick={() => void copyLink()}
      iconLeft={
        copied ? (
          <IconCheck size={14} stroke={2} />
        ) : (
          <IconCopy size={14} stroke={1.8} />
        )
      }
    >
      {copied ? copiedLabel : label}
    </Button>
  );
}

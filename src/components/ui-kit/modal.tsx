"use client";

import { IconX } from "@tabler/icons-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

import { IconButton } from "./button";

const modalSizes = {
  sm: "sm:max-w-md",
  md: "sm:max-w-xl",
  lg: "sm:max-w-2xl",
  xl: "sm:max-w-3xl",
  wide: "sm:max-w-5xl",
};

const modalLayers = {
  base: "z-[60]",
  raised: "z-[80]",
  top: "z-[110]",
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  headerActions?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  size?: keyof typeof modalSizes;
  layer?: keyof typeof modalLayers;
  bodyClassName?: string;
  panelClassName?: string;
  closeLabel?: string;
}

export function Modal({
  open,
  onClose,
  title,
  description,
  headerActions,
  footer,
  children,
  size = "lg",
  layer = "base",
  bodyClassName,
  panelClassName,
  closeLabel = "Close dialog",
}: ModalProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <DialogContent
        showCloseButton={false}
        onOpenAutoFocus={(event) => {
          const panel = event.target as HTMLElement;
          const target =
            panel.querySelector<HTMLElement>("[data-dialog-autofocus]") ??
            panel.querySelector<HTMLElement>("[data-dialog-close]");

          if (target) {
            event.preventDefault();
            target.focus();
          }
        }}
        className={cn(
          "flex max-h-[92svh] w-full flex-col gap-0 overflow-hidden border border-line bg-card p-0 sm:max-h-[min(92svh,920px)] sm:rounded-[1.25rem] max-sm:top-auto max-sm:bottom-0 max-sm:translate-y-0 max-sm:rounded-b-none max-sm:rounded-t-[1.5rem]",
          modalSizes[size],
          modalLayers[layer],
          panelClassName,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6 sm:py-5">
          <div className="min-w-0 pt-0.5">
            <DialogTitle className="truncate text-base font-semibold tracking-[-0.02em] text-ink">
              {title ?? "Dialog"}
            </DialogTitle>
            {description ? (
              <DialogDescription className="mt-1 text-[13px] leading-5 text-muted-foreground">
                {description}
              </DialogDescription>
            ) : (
              <DialogDescription className="sr-only">
                {typeof title === "string" ? `${title} dialog` : "Dialog"}
              </DialogDescription>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {headerActions}
            <IconButton
              label={closeLabel}
              onClick={onClose}
              tooltip={false}
              data-dialog-close
            >
              <IconX size={16} stroke={1.8} />
            </IconButton>
          </div>
        </div>

        <div
          className={cn(
            "scroll-slim min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-6",
            bodyClassName,
          )}
        >
          {children}
        </div>

        {footer ? (
          <div className="border-t border-line bg-card px-5 py-4 sm:px-6">
            {footer}
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

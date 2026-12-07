"use client";

import { IconAlertTriangle, IconInfoCircle } from "@tabler/icons-react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ConfirmOptions {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "default" | "danger";
}

interface ConfirmState {
  options: ConfirmOptions;
  resolve: (value: boolean) => void;
}

interface ConfirmContextValue {
  confirm: (options: ConfirmOptions) => Promise<boolean>;
}

const ConfirmContext = createContext<ConfirmContextValue | null>(null);

export function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ConfirmState | null>(null);
  const stateRef = useRef<ConfirmState | null>(null);

  const confirm = useCallback((options: ConfirmOptions) => {
    return new Promise<boolean>((resolve) => {
      stateRef.current?.resolve(false);
      const next = { options, resolve };
      stateRef.current = next;
      setState(next);
    });
  }, []);

  const close = useCallback((value: boolean) => {
    const active = stateRef.current;
    stateRef.current = null;
    setState(null);
    active?.resolve(value);
  }, []);

  const tone = state?.options.tone ?? "default";
  const Icon = tone === "danger" ? IconAlertTriangle : IconInfoCircle;
  const value = useMemo(() => ({ confirm }), [confirm]);

  return (
    <ConfirmContext.Provider value={value}>
      {children}

      <AlertDialog
        open={Boolean(state)}
        onOpenChange={(open) => {
          if (!open) close(false);
        }}
      >
        <AlertDialogContent className="gap-5 rounded-[1.25rem] border border-line bg-card p-5 sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogMedia
              className={cn(
                "size-11 rounded-full",
                tone === "danger"
                  ? "bg-danger-soft text-danger"
                  : "bg-sage-soft text-forest",
              )}
            >
              <Icon size={20} stroke={1.7} />
            </AlertDialogMedia>
            <AlertDialogTitle className="text-xl font-semibold tracking-[-0.03em]">
              {state?.options.title ?? "Are you sure?"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm leading-6 text-ink-soft">
              {state?.options.description}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-full">
              {state?.options.cancelLabel ?? "Cancel"}
            </AlertDialogCancel>
            <Button
              variant={tone === "danger" ? "destructive" : "default"}
              className="rounded-full"
              onClick={() => close(true)}
            >
              {state?.options.confirmLabel ?? "Confirm"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ConfirmContext.Provider>
  );
}

export function useConfirm(): ConfirmContextValue {
  const context = useContext(ConfirmContext);

  if (!context) {
    throw new Error("useConfirm must be used within a ConfirmProvider");
  }

  return context;
}

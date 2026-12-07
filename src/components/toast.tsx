"use client";

import { toast as sonnerToast } from "sonner";

import { Toaster } from "@/components/ui/sonner";

type ToastTone = "success" | "error" | "info";

interface ToastInput {
  title: string;
  description?: string;
  tone?: ToastTone;
  duration?: number;
}

interface ToastContextValue {
  toast: (input: ToastInput) => void;
}

const toastApi: ToastContextValue = {
  toast: ({ title, description, tone = "info", duration = 4500 }) => {
    const options = { description, duration };

    if (tone === "success") {
      sonnerToast.success(title, options);
      return;
    }

    if (tone === "error") {
      sonnerToast.error(title, options);
      return;
    }

    sonnerToast.info(title, options);
  },
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="bottom-right"
        offset={16}
        gap={10}
        visibleToasts={3}
        richColors
        closeButton
      />
    </>
  );
}

export function useToast(): ToastContextValue {
  return toastApi;
}

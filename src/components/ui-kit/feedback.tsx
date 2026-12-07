import {
  IconAlertTriangle,
  IconRefresh,
} from "@tabler/icons-react";

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton as ShadcnSkeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

import { Button } from "./button";

export function Skeleton({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <ShadcnSkeleton
      aria-hidden="true"
      style={style}
      className={cn("skeleton rounded-xl bg-transparent", className)}
    />
  );
}

export function ErrorNotice({
  title = "Something went wrong",
  message,
  onRetry,
  dark = false,
  className,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-start gap-3 rounded-2xl border px-4 py-4 text-sm sm:flex-row sm:items-center sm:justify-between",
        dark
          ? "border-[#e9957f]/25 bg-[#5a2a1e]/40 text-[#ffcab9]"
          : "border-danger/20 bg-danger-soft/55 text-danger",
        className,
      )}
    >
      <div>
        <p className="font-medium">{title}</p>
        <p
          className={cn(
            "mt-1 text-[13px] leading-5",
            dark ? "text-[#f3c3b5]" : "text-danger/85",
          )}
        >
          {message}
        </p>
      </div>
      {onRetry ? (
        <Button
          variant="secondary"
          size="sm"
          onClick={onRetry}
          iconLeft={<IconRefresh size={13} stroke={1.8} />}
          className={cn(
            dark &&
              "border-[#ffcab9]/30 bg-transparent text-[#ffcab9] hover:bg-[#ffcab9]/10",
            !dark &&
              "border-danger/30 bg-transparent text-danger hover:bg-danger/10",
          )}
        >
          Try again
        </Button>
      ) : null}
    </div>
  );
}

export function FormError({
  message,
  dark = false,
  className,
}: {
  message: string | null;
  dark?: boolean;
  className?: string;
}) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-[12px] leading-5",
        dark
          ? "border-[#e9957f]/25 bg-[#5a2a1e]/45 text-[#ffcab9]"
          : "border-danger/20 bg-danger-soft/60 text-danger",
        className,
      )}
    >
      <IconAlertTriangle size={15} stroke={1.8} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <Empty
      className={cn(
        "rounded-[1.5rem] border border-dashed border-line-strong/80 bg-transparent px-6 py-16 sm:py-20",
        className,
      )}
    >
      <EmptyMedia
        variant="icon"
        className="size-14 rounded-2xl bg-lime-soft text-forest"
      >
        {icon}
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle className="text-2xl font-semibold tracking-[-0.03em] text-ink">
          {title}
        </EmptyTitle>
        <EmptyDescription className="max-w-sm text-sm leading-6 text-ink-soft">
          {description}
        </EmptyDescription>
      </EmptyHeader>
      {action ? <EmptyContent className="mt-2">{action}</EmptyContent> : null}
    </Empty>
  );
}

export function NoResults({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[1.5rem] border border-dashed border-line-strong/80 px-6 py-16 text-center",
        className,
      )}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        {title}
      </p>
      <p className="mt-2 text-sm text-ink-soft">{description}</p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}

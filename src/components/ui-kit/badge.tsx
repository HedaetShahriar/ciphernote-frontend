import { Badge as ShadcnBadge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/types";

export type BadgeTone =
  | "neutral"
  | "admin"
  | "user"
  | "accent"
  | "outline"
  | "danger";

const badgeToneClasses: Record<BadgeTone, string> = {
  neutral: "border-transparent bg-secondary text-secondary-foreground",
  admin: "border-transparent bg-forest text-lime",
  user: "border-transparent bg-sage-soft text-forest",
  accent: "border-transparent bg-lime text-forest",
  outline: "border-line-strong bg-transparent text-ink-soft",
  danger: "border-transparent bg-danger-soft text-danger",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <ShadcnBadge
      variant={tone === "outline" ? "outline" : "secondary"}
      className={cn(
        "h-auto rounded-full px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.12em]",
        badgeToneClasses[tone],
        className,
      )}
    >
      {children}
    </ShadcnBadge>
  );
}

export function RoleBadge({ role }: { role: Role }) {
  return <Badge tone={role === "Admin" ? "admin" : "user"}>{role}</Badge>;
}

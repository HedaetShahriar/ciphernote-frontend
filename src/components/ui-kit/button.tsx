import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button as ShadcnButton } from "@/components/ui/button";
import { Spinner as ShadcnSpinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "primary"
  | "accent"
  | "secondary"
  | "ghost"
  | "danger"
  | "onDark";

type ButtonSize = "sm" | "md" | "lg";

const variantMap = {
  primary: "default",
  accent: "accent",
  secondary: "outline",
  ghost: "ghost",
  danger: "destructive",
  onDark: "onDark",
} as const;

const sizeMap = {
  sm: "sm",
  md: "default",
  lg: "lg",
} as const;

export interface ButtonProps
  extends Omit<
    React.ComponentProps<typeof ShadcnButton>,
    "variant" | "size" | "children"
  > {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  children?: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  iconLeft,
  iconRight,
  className,
  disabled,
  children,
  type = "button",
  asChild = false,
  ...props
}: ButtonProps) {
  if (asChild) {
    return (
      <ShadcnButton
        asChild
        variant={variantMap[variant]}
        size={sizeMap[size]}
        disabled={disabled}
        className={cn("font-medium", className)}
        {...props}
      >
        {children}
      </ShadcnButton>
    );
  }

  return (
    <ShadcnButton
      type={type}
      variant={variantMap[variant]}
      size={sizeMap[size]}
      disabled={disabled || loading}
      className={cn("font-medium", className)}
      {...props}
    >
      {loading ? <ShadcnSpinner className="size-4" /> : iconLeft}
      {children}
      {!loading ? iconRight : null}
    </ShadcnButton>
  );
}

interface IconButtonProps
  extends Omit<
    React.ComponentProps<typeof ShadcnButton>,
    "variant" | "size" | "children"
  > {
  label: string;
  tone?: "default" | "danger" | "onDark";
  tooltip?: boolean;
  children: React.ReactNode;
}

export function IconButton({
  label,
  tone = "default",
  tooltip = true,
  className,
  type = "button",
  children,
  ...props
}: IconButtonProps) {
  const button = (
    <ShadcnButton
      type={type}
      aria-label={label}
      title={tooltip ? undefined : label}
      variant={tone === "onDark" ? "onDark" : "ghost"}
      size="icon-sm"
      className={cn(
        tone === "default" &&
          "border border-line bg-card text-ink-soft hover:border-line-strong hover:bg-card hover:text-ink",
        tone === "danger" &&
          "text-muted-foreground hover:bg-danger-soft hover:text-danger",
        className,
      )}
      {...props}
    >
      {children}
    </ShadcnButton>
  );

  if (!tooltip) return button;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent sideOffset={6}>{label}</TooltipContent>
    </Tooltip>
  );
}

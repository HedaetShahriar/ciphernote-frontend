import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function SectionCard({
  title,
  description,
  children,
  footer,
  className,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-[1.35rem] border border-line bg-paper-raised p-6 sm:p-7",
        className,
      )}
    >
      <div>
        <h2 className="text-xl font-semibold tracking-[-0.03em] text-ink">
          {title}
        </h2>
        {description ? (
          <p className="mt-1 text-[13px] leading-5 text-ink-soft">
            {description}
          </p>
        ) : null}
      </div>

      <Separator className="my-6" />

      {children}

      {footer ? <div className="mt-5">{footer}</div> : null}
    </section>
  );
}

export function FormActions({
  hint,
  children,
  className,
}: {
  hint?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3",
        className,
      )}
    >
      <div className="text-[11px] text-muted-foreground">{hint}</div>
      <div className="flex shrink-0 items-center gap-2">{children}</div>
    </div>
  );
}

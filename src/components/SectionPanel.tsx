import * as React from "react";

import { cn } from "@/lib/utils";

type SectionPanelProps = {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
};

/**
 * Premium bordered panel used to visually wrap each page section.
 * Keeps styling consistent without touching the global theme.
 */
export function SectionPanel({ children, className, contentClassName }: SectionPanelProps) {
  return (
    <div
      className={cn(
        "relative rounded-3xl bg-background",
        // Double border + subtle glow
        "border border-foreground/40 shadow-[0_18px_60px_-48px_hsl(var(--foreground)/0.55)]",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-3xl before:border before:border-foreground/15",
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-3xl after:shadow-[0_0_0_1px_hsl(var(--primary)/0.08),0_26px_90px_-70px_hsl(var(--primary)/0.6)]",
        className,
      )}
    >
      <div className={cn("relative p-6 sm:p-8", contentClassName)}>{children}</div>
    </div>
  );
}

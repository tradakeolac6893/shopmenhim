import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface FilterChipProps extends ComponentProps<"button"> {
  active?: boolean;
}

/**
 * Chip 36px theo design system. Presentational — state do component cha giữ.
 */
export function FilterChip({
  active = false,
  className,
  type = "button",
  ...props
}: FilterChipProps) {
  return (
    <button
      type={type}
      aria-pressed={active}
      className={cn(
        "h-9 shrink-0 rounded-pill px-4 text-label-md transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-strong",
        active
          ? "bg-brand text-white"
          : "bg-trust text-ink-soft hover:bg-trust-deep hover:text-ink",
        className,
      )}
      {...props}
    />
  );
}

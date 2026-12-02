import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends ComponentProps<"div"> {
  /** `plain` bỏ padding để tự bố cục bên trong (ví dụ card có ảnh full-bleed). */
  padding?: "none" | "sm" | "md" | "lg";
}

const paddings = {
  none: "",
  sm: "p-2",
  md: "p-4",
  lg: "p-4 sm:p-6",
} as const;

/**
 * Bề mặt trắng + bán kính 16px + viền 1px low-contrast + bóng ambient —
 * đúng đặc tả "Product Cards" của design system.
 */
export function Card({ padding = "md", className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-line bg-surface shadow-card",
        paddings[padding],
        className,
      )}
      {...props}
    />
  );
}

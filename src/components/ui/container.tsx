import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Nguồn duy nhất của gutter ngang và max-width. Design system quy định
 * container tối đa 1200px, margin 1rem (mobile) → 1.5rem → 2rem (desktop).
 */
export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8", className)}
    >
      {children}
    </div>
  );
}

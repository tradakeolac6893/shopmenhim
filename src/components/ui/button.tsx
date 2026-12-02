import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost" | "clinical";
type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white shadow-card hover:bg-brand-strong",
  outline: "border border-line bg-surface text-ink hover:bg-trust",
  ghost: "text-ink hover:bg-trust",
  clinical: "bg-trust text-ink hover:bg-trust-deep",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-label-md",
  md: "h-11 px-4 text-label-lg",
  lg: "min-h-12 px-6 text-label-lg",
};

const base = cn(
  "inline-flex items-center justify-center gap-2 rounded-btn font-semibold",
  "transition-[background-color,transform,box-shadow] duration-150 active:scale-[0.99]",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-strong",
  "disabled:pointer-events-none disabled:opacity-50",
);

interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

interface ButtonLinkProps extends ComponentProps<"a"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/**
 * Cùng hình thức với `Button` nhưng render ra `<a>` — dùng cho CTA điều hướng
 * (anchor tới section, `tel:`, link Zalo) để giữ đúng semantics.
 */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const control = cn(
  "h-12 w-full rounded-btn border bg-surface px-3 text-body-md text-ink",
  "placeholder:text-ink-faint",
  "focus:outline-none focus:ring-[3px]",
  "border-line focus:border-clinical focus:ring-clinical/15",
  // Viền đỏ khi component cha đánh dấu aria-invalid
  "aria-[invalid=true]:border-error aria-[invalid=true]:focus:border-error",
  "aria-[invalid=true]:focus:ring-error/15",
);

interface FieldProps {
  label: string;
  htmlFor: string;
  children: ReactNode;
  hint?: string;
  /** Thông báo lỗi; khi có thì thay chỗ của `hint`. */
  error?: string | null;
  /** Ẩn label về mặt hình ảnh nhưng vẫn giữ cho trình đọc màn hình. */
  srOnlyLabel?: boolean;
  className?: string;
}

/**
 * Id của phần mô tả/lỗi, để component cha gắn vào `aria-describedby`.
 */
export function describedById(htmlFor: string): string {
  return `${htmlFor}-message`;
}

export function Field({
  label,
  htmlFor,
  children,
  hint,
  error,
  srOnlyLabel = false,
  className,
}: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={htmlFor}
        className={cn("text-label-md text-ink", srOnlyLabel && "sr-only")}
      >
        {label}
      </label>
      {children}
      {error ? (
        <p
          id={describedById(htmlFor)}
          role="alert"
          className="text-body-sm font-medium text-error"
        >
          {error}
        </p>
      ) : hint ? (
        <p id={describedById(htmlFor)} className="text-body-sm text-ink-soft">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, className)} {...props} />;
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select className={cn(control, "pr-8", className)} {...props} />;
}

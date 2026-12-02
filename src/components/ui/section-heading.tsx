import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  /** Nội dung phụ căn phải cùng hàng với tiêu đề (vd "4 Mẫu", "4.9/5"). */
  meta?: ReactNode;
  className?: string;
}

export function SectionHeading({
  title,
  description,
  meta,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-headline-sm text-ink sm:text-headline-md">{title}</h2>
        {meta ? <div className="shrink-0">{meta}</div> : null}
      </div>
      {description ? (
        <p className="max-w-2xl text-body-md text-ink-soft">{description}</p>
      ) : null}
    </div>
  );
}

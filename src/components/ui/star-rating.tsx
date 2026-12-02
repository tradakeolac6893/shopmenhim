import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  /** Số sao sáng, 0–5. */
  rating: number;
  size?: number;
  className?: string;
  /** Nhãn cho trình đọc màn hình; mặc định "x trên 5 sao". */
  label?: string;
}

export function StarRating({
  rating,
  size = 16,
  className,
  label,
}: StarRatingProps) {
  const filled = Math.round(Math.min(Math.max(rating, 0), 5));

  return (
    <span
      className={cn("inline-flex items-center gap-0.5 text-brand", className)}
      role="img"
      aria-label={label ?? `${filled} trên 5 sao`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          width={size}
          height={size}
          className={index < filled ? "fill-brand" : "fill-none text-ink-faint"}
        />
      ))}
    </span>
  );
}

import { cn } from "@/lib/utils";

/**
 * `Intl.NumberFormat` với locale cố định là deterministic, nên an toàn khi
 * prerender dưới `cacheComponents` (khác với `new Date()`).
 */
const vnd = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 0,
});

export function formatVnd(value: number): string {
  return vnd.format(value);
}

/** Phần trăm giảm, làm tròn xuống để không nói quá mức khuyến mãi. */
export function discountPercent(price: number, originalPrice: number): number {
  if (originalPrice <= 0 || price >= originalPrice) return 0;
  return Math.floor(((originalPrice - price) / originalPrice) * 100);
}

interface PriceProps {
  price: number;
  originalPrice?: number;
  className?: string;
}

export function Price({ price, originalPrice, className }: PriceProps) {
  return (
    <p className={cn("flex flex-wrap items-baseline gap-1.5", className)}>
      <span className="text-title-md text-brand-strong">{formatVnd(price)}</span>
      {originalPrice && originalPrice > price ? (
        <span className="text-body-sm text-ink-faint line-through">
          {formatVnd(originalPrice)}
        </span>
      ) : null}
    </p>
  );
}

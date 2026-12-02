import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "solid" | "trust" | "clinical" | "glass";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  /** Pill coral đặc — dùng cho mức giảm giá trên ảnh sản phẩm. */
  solid: "bg-brand text-white",
  /** Pill nền pastel — nhãn trung tính. */
  trust: "bg-trust text-ink",
  /** Nhãn xác thực / bảo hành. */
  clinical: "bg-clinical-soft text-clinical",
  /** Pill trắng mờ đặt trên ảnh. */
  glass: "bg-white/95 text-ink shadow-hairline backdrop-blur-sm",
};

export function Badge({ children, variant = "trust", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-pill px-2.5 py-1 text-label-sm",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

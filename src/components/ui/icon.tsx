import {
  BadgeCheck,
  Headset,
  MessageCircle,
  Phone,
  Play,
  RefreshCw,
  Send,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
} from "lucide-react";
import type { IconName } from "@/types";
import { cn } from "@/lib/utils";

const icons = {
  "shield-check": ShieldCheck,
  shield: Shield,
  refresh: RefreshCw,
  truck: Truck,
  verified: BadgeCheck,
  headset: Headset,
  phone: Phone,
  bag: ShoppingBag,
  chat: MessageCircle,
  send: Send,
  store: Store,
  play: Play,
} as const satisfies Record<IconName, unknown>;

interface IconProps {
  name: IconName;
  /** Kích thước px, mặc định 20. */
  size?: number;
  className?: string;
}

export function Icon({ name, size = 20, className }: IconProps) {
  const Glyph = icons[name];

  return (
    <Glyph
      aria-hidden="true"
      width={size}
      height={size}
      strokeWidth={2}
      className={cn("shrink-0", className)}
    />
  );
}

"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Bar CTA dính đáy trên mobile — thay cho bottom tab nav của bản app shell,
 * vì landing page chỉ có một route. Chỉ hiện sau khi mẹ cuộn qua hero.
 */
export function StickyCtaBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 shadow-float backdrop-blur-xl transition-transform duration-200 lg:hidden",
        "pb-[env(safe-area-inset-bottom,0px)]",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      aria-hidden={!visible}
    >
      <div className="flex items-center gap-2 p-3">
        <ButtonLink
          href={`tel:${siteConfig.hotline}`}
          variant="outline"
          size="lg"
          className="flex-1"
          tabIndex={visible ? undefined : -1}
        >
          <Icon name="phone" size={18} className="text-clinical" />
          Gọi ngay
        </ButtonLink>
        <ButtonLink
          href="#consultation"
          size="lg"
          className="flex-[1.2]"
          tabIndex={visible ? undefined : -1}
        >
          <Icon name="chat" size={18} />
          Tư vấn miễn phí
        </ButtonLink>
      </div>
    </div>
  );
}

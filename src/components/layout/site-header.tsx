import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { mainNav, siteConfig } from "@/lib/constants";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/85 shadow-hairline backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#hero" className="flex min-w-0 items-center gap-2">
          <Image
            src={siteConfig.logo}
            alt=""
            width={40}
            height={40}
            priority
            className="size-10 rounded-pill object-cover"
          />
          <span className="truncate text-title-md text-ink">
            {siteConfig.name}
          </span>
        </a>

        <nav aria-label="Điều hướng chính" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-btn px-3 py-2 text-label-lg text-ink-soft transition-colors hover:bg-trust hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`tel:${siteConfig.hotline}`}
            className="hidden items-center gap-1.5 text-label-lg text-ink sm:flex"
          >
            <Icon name="phone" size={18} className="text-clinical" />
            {siteConfig.hotlineLabel}
          </a>
          <ButtonLink
            href={siteConfig.zaloUrl}
            target="_blank"
            rel="noreferrer noopener"
            size="sm"
          >
            <Icon name="headset" size={18} />
            Tư vấn Zalo
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}

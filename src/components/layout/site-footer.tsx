import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { mainNav, siteConfig } from "@/lib/constants";

/**
 * `cacheComponents` treats `new Date()` as an unstable value during
 * prerendering, so the copyright year is prerendered and cached instead.
 */
export async function SiteFooter() {
  "use cache";

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-trust pb-24 lg:pb-0">
      <Container className="flex flex-col gap-6 py-10">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-2">
            <p className="flex items-center gap-2 text-title-md text-ink">
              <Image
                src={siteConfig.logo}
                alt=""
                width={36}
                height={36}
                className="size-9 rounded-pill object-cover"
              />
              {siteConfig.name} — Máy Hút Sữa Chính Hãng
            </p>
            <p className="text-body-sm text-ink-soft">
              Cửa hàng & bảo hành: {siteConfig.storeAddress}
            </p>
            <p className="text-body-sm text-ink-soft">
              Giờ mở cửa: {siteConfig.openingHours} (tất cả các ngày trong tuần)
            </p>
            <a
              href={`tel:${siteConfig.hotline}`}
              className="mt-1 flex items-center gap-2 text-label-lg text-brand-strong"
            >
              <Icon name="phone" size={18} />
              Hotline / Zalo: {siteConfig.hotlineLabel}
            </a>
          </div>

          <nav aria-label="Liên kết chân trang">
            <ul className="grid grid-cols-2 gap-2">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-body-md text-ink-soft hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="border-t border-line pt-4 text-body-sm text-ink-faint">
          &copy; {year} {siteConfig.name}. Hình ảnh sản phẩm mang tính minh hoạ.
        </p>
      </Container>
    </footer>
  );
}

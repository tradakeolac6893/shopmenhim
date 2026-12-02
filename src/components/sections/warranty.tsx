import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig, warrantyPerks } from "@/lib/constants";

export function Warranty() {
  return (
    <section className="py-10 sm:py-14" id="warranty">
      <Container>
        <div className="flex flex-col gap-6 rounded-card border border-line bg-trust p-4 sm:p-8">
          <SectionHeading
            title="Chính Sách Bảo Hành & Hậu Mãi"
            description={`Mua máy hút sữa là khoản đầu tư lớn — ${siteConfig.name} cam kết rõ ràng từng điều khoản.`}
          />

          <ul className="grid gap-2 sm:gap-4 lg:grid-cols-3">
            {warrantyPerks.map((perk) => (
              <li
                key={perk.title}
                className="flex flex-col gap-2 rounded-card border border-line bg-surface p-4"
              >
                <span className="flex size-10 items-center justify-center rounded-btn bg-clinical-soft text-clinical">
                  <Icon name={perk.icon} size={22} />
                </span>
                <p className="text-title-md text-ink">{perk.title}</p>
                <p className="text-body-sm text-ink-soft">{perk.description}</p>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-body-md text-ink-soft">
              Bảo hành & đổi trả trực tiếp tại:{" "}
              <span className="text-ink">{siteConfig.storeAddress}</span>
            </p>
            <ButtonLink
              href={`tel:${siteConfig.hotline}`}
              variant="outline"
              className="w-full sm:w-auto"
            >
              <Icon name="phone" size={18} className="text-clinical" />
              Gọi {siteConfig.hotlineLabel}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

import { ConsultationForm } from "@/components/sections/consultation-form";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { consultationContent, siteConfig } from "@/lib/constants";

export function Consultation() {
  return (
    <section className="py-10 sm:py-14" id="consultation">
      <Container>
        <div className="grid gap-6 rounded-card border border-line bg-trust p-4 sm:p-8 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="text-headline-sm text-ink sm:text-headline-md">
                {consultationContent.title}
              </h2>
              <p className="text-body-md text-ink-soft">
                {consultationContent.description}
              </p>
            </div>

            <ul className="flex flex-col gap-2">
              {[
                "Đo và chọn đúng size phễu cho mẹ",
                "So sánh máy theo ngân sách và nhu cầu kích sữa",
                "Hướng dẫn lịch hút sữa trong 6 tuần đầu",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-body-md text-ink"
                >
                  <span className="mt-0.5 flex size-5 items-center justify-center rounded-pill bg-clinical text-white">
                    <Icon name="verified" size={13} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col gap-2 border-t border-line pt-4 sm:flex-row">
              <ButtonLink
                href={`tel:${siteConfig.hotline}`}
                variant="outline"
                className="w-full sm:w-auto"
              >
                <Icon name="phone" size={18} className="text-clinical" />
                {siteConfig.hotlineLabel}
              </ButtonLink>
              <ButtonLink
                href={siteConfig.zaloUrl}
                target="_blank"
                rel="noreferrer noopener"
                variant="outline"
                className="w-full sm:w-auto"
              >
                <Icon name="chat" size={18} className="text-clinical" />
                Chat Zalo ngay
              </ButtonLink>
            </div>
          </div>

          <div className="rounded-card border border-line bg-surface p-4 sm:p-6">
            <ConsultationForm />
          </div>
        </div>
      </Container>
    </section>
  );
}

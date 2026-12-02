import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { heroContent } from "@/lib/constants";

export function Hero() {
  return (
    <section className="pt-4 pb-10 sm:pt-6 sm:pb-14" id="hero">
      <Container>
        <div className="overflow-hidden rounded-card border border-line bg-surface shadow-float">
          <div className="grid lg:grid-cols-[1.1fr_1fr]">
            {/* Ảnh: trên mobile là nền có overlay chữ, từ lg tách thành cột phải */}
            <div className="relative order-1 h-72 w-full sm:h-96 lg:order-2 lg:h-full lg:min-h-[30rem]">
              <Image
                src={heroContent.image}
                alt={heroContent.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent lg:hidden" />

              <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                {heroContent.badges.map((badge) => (
                  <Badge key={badge} variant="glass">
                    <Icon name="verified" size={14} className="text-clinical" />
                    {badge}
                  </Badge>
                ))}
              </div>

              {/* Chữ đè lên ảnh — chỉ ở mobile/tablet, giống thiết kế gốc */}
              <div className="absolute inset-x-4 bottom-4 text-white lg:hidden">
                <h1 className="text-display-sm">{heroContent.title}</h1>
                <p className="mt-1 text-body-sm text-white/90">
                  {heroContent.description}
                </p>
              </div>
            </div>

            <div className="order-2 flex flex-col gap-4 p-4 sm:p-6 lg:order-1 lg:justify-center lg:gap-6 lg:p-10">
              {/* Bản desktop của tiêu đề, đặt cạnh ảnh thay vì đè lên */}
              <div className="hidden flex-col gap-3 lg:flex">
                <h1 className="text-display-lg text-ink">{heroContent.title}</h1>
                <p className="text-body-lg text-ink-soft">
                  {heroContent.description}
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <ButtonLink
                  href={heroContent.primaryCta.href}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <Icon name="bag" />
                  {heroContent.primaryCta.label}
                </ButtonLink>
                <ButtonLink
                  href={heroContent.secondaryCta.href}
                  variant="clinical"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <Icon name="chat" className="text-clinical" />
                  {heroContent.secondaryCta.label}
                </ButtonLink>
              </div>

              <dl className="grid grid-cols-3 gap-2 border-t border-line pt-4">
                {heroContent.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="text-title-lg text-ink">{stat.value}</dd>
                    <p className="text-body-sm text-ink-soft">{stat.label}</p>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

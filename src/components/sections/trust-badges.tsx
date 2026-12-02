import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { trustBadges } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function TrustBadges() {
  return (
    <section className="bg-trust py-10 sm:py-14" id="trust">
      <Container>
        <ul className="grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-4">
          {trustBadges.map((badge) => (
            <li key={badge.title}>
              <Card className="flex h-full flex-col items-start gap-2">
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-btn",
                    badge.tone === "clinical"
                      ? "bg-clinical-soft text-clinical"
                      : "bg-brand-soft text-brand-strong",
                  )}
                >
                  <Icon name={badge.icon} size={22} />
                </span>
                <div>
                  <p className="text-title-md text-ink">{badge.title}</p>
                  <p className="text-body-sm text-ink-soft">{badge.description}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

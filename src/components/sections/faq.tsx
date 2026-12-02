import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqItems } from "@/lib/constants";

/**
 * Dùng `<details>` thay vì state React — accordion hoạt động không cần JS,
 * nên section này vẫn là Server Component.
 */
export function Faq() {
  return (
    <section className="py-10 sm:py-14" id="faq">
      <Container className="flex flex-col gap-4 sm:gap-6">
        <SectionHeading
          title="Mẹ Thường Hỏi"
          description="Chưa thấy câu trả lời mẹ cần? Nhắn Zalo, chuyên viên phản hồi trong 10 phút."
        />

        <ul className="flex flex-col gap-2">
          {faqItems.map((item) => (
            <li key={item.question}>
              <details className="group rounded-card border border-line bg-surface px-4 shadow-card open:bg-trust/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-title-md text-ink marker:hidden">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="text-brand-strong transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-4 text-body-md text-ink-soft">{item.answer}</p>
              </details>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

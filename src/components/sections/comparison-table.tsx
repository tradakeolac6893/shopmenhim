import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { comparisonRows } from "@/lib/constants";
import { cn } from "@/lib/utils";

const toneClass = {
  clinical: "text-clinical font-semibold",
  brand: "text-brand-strong font-semibold",
} as const;

export function ComparisonTable() {
  return (
    <section className="py-10 sm:py-14" id="compare">
      <Container className="flex flex-col gap-4 sm:gap-6">
        <SectionHeading
          title="So Sánh Medela & Bololo"
          description="Hai dòng máy phục vụ hai nhu cầu khác nhau — bảng dưới giúp mẹ chọn nhanh."
        />

        <div className="overflow-hidden rounded-card border border-line bg-surface shadow-card">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Bảng so sánh thông số máy hút sữa Medela và Bololo
            </caption>
            <thead>
              <tr className="bg-trust">
                <th scope="col" className="p-3 text-label-md text-ink">
                  Tính năng
                </th>
                <th scope="col" className="p-3 text-center text-label-md text-ink">
                  Medela
                </th>
                <th scope="col" className="p-3 text-center text-label-md text-ink">
                  Bololo
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, index) => (
                <tr
                  key={row.feature}
                  className={index % 2 === 1 ? "bg-trust/40" : undefined}
                >
                  <th
                    scope="row"
                    className="p-3 text-label-md font-semibold text-ink-soft"
                  >
                    {row.feature}
                  </th>
                  <td
                    className={cn(
                      "p-3 text-center text-body-sm text-ink sm:text-body-md",
                      row.tone && toneClass[row.tone],
                    )}
                  >
                    {row.medela}
                  </td>
                  <td
                    className={cn(
                      "p-3 text-center text-body-sm text-ink sm:text-body-md",
                      row.tone && toneClass[row.tone],
                    )}
                  >
                    {row.bololo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}

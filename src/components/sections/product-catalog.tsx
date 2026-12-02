import { ProductGrid } from "@/components/sections/product-grid";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { products } from "@/lib/constants";

export function ProductCatalog() {
  return (
    <section className="py-10 sm:py-14" id="catalog">
      <Container className="flex flex-col gap-4 sm:gap-6">
        <SectionHeading
          title="Máy Hút Sữa Bán Chạy"
          description="Toàn bộ máy đều nguyên seal, kích hoạt bảo hành bằng số serial ngay khi mẹ nhận hàng."
          meta={
            <span className="text-label-md text-brand-strong">
              {products.length} Mẫu
            </span>
          }
        />
        <ProductGrid />
      </Container>
    </section>
  );
}

import { ComparisonTable } from "@/components/sections/comparison-table";
import { Consultation } from "@/components/sections/consultation";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { ProductCatalog } from "@/components/sections/product-catalog";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustBadges } from "@/components/sections/trust-badges";
import { Warranty } from "@/components/sections/warranty";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <ProductCatalog />
      <ComparisonTable />
      <Testimonials />
      <Warranty />
      <Faq />
      <Consultation />
    </>
  );
}

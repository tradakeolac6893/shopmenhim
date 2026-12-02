"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/sections/product-card";
import { FilterChip } from "@/components/ui/filter-chip";
import { requestConsult } from "@/lib/consult-events";
import { brandFilters, products } from "@/lib/constants";
import type { Product } from "@/types";

/**
 * Client leaf duy nhất của catalog: giữ state filter và chuyển tên máy sang
 * form tư vấn. Dữ liệu sản phẩm là hằng số nên import trực tiếp.
 */
export function ProductGrid() {
  const [filter, setFilter] = useState("all");

  const visible = useMemo(
    () =>
      products.filter(
        (product) =>
          filter === "all" ||
          product.brand === filter ||
          product.pumpType === filter,
      ),
    [filter],
  );

  function handleRequestQuote(product: Product) {
    requestConsult({ productName: product.name, brand: product.brand });
  }

  return (
    <div className="flex flex-col gap-4">
      <div
        className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
        role="group"
        aria-label="Lọc theo thương hiệu"
      >
        {brandFilters.map((option) => (
          <FilterChip
            key={option.value}
            active={filter === option.value}
            onClick={() => setFilter(option.value)}
          >
            {option.label}
          </FilterChip>
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-4">
        {visible.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} onRequestQuote={handleRequestQuote} />
          </li>
        ))}
      </ul>

      {visible.length === 0 ? (
        <p className="py-6 text-center text-body-md text-ink-soft">
          Chưa có mẫu nào trong nhóm này. Mẹ bấm &quot;Tất cả&quot; để xem lại
          toàn bộ.
        </p>
      ) : null}
    </div>
  );
}

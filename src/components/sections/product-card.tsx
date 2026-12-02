import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Price, discountPercent } from "@/components/ui/price";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  /** Chạy khi mẹ bấm "Nhận báo giá" — cha (client) xử lý prefill form. */
  onRequestQuote: (product: Product) => void;
}

export function ProductCard({ product, onRequestQuote }: ProductCardProps) {
  const discount = discountPercent(product.price, product.originalPrice);

  return (
    <Card padding="sm" className="flex h-full flex-col justify-between gap-2">
      <div>
        <div className="relative mb-2 h-36 w-full overflow-hidden rounded-xl bg-trust sm:h-48">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover"
          />
          {discount > 0 ? (
            <Badge variant="solid" className="absolute top-2 left-2">
              -{discount}%
            </Badge>
          ) : null}
        </div>

        <Badge variant="clinical" className="mb-1 rounded-md">
          <Icon name="verified" size={12} />
          {product.warrantyLabel}
        </Badge>

        <h3 className="text-title-md text-ink">{product.name}</h3>
        <p className="mt-0.5 text-body-sm text-ink-soft">{product.highlight}</p>
        <Price
          price={product.price}
          originalPrice={product.originalPrice}
          className="mt-1"
        />
      </div>

      <Button
        size="md"
        className="w-full"
        onClick={() => onRequestQuote(product)}
      >
        <Icon name="chat" size={18} />
        Nhận Báo Giá
      </Button>
    </Card>
  );
}

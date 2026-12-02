/**
 * Shared, app-wide types. Feature-specific types should live next to
 * the feature itself; only put things here that are reused broadly.
 */

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  /** Đường dẫn file logo trong `public/`. */
  logo: string;
  hotline: string;
  hotlineLabel: string;
  zaloUrl: string;
  storeAddress: string;
  openingHours: string;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

/** Tên hãng dùng cho filter ở catalog. */
export type Brand = "medela" | "bololo";

/** Kiểu máy — "wearable" là máy không dây, rảnh tay. */
export type PumpType = "electric" | "wearable";

export type IconName =
  | "shield-check"
  | "shield"
  | "refresh"
  | "truck"
  | "verified"
  | "headset"
  | "phone"
  | "bag"
  | "chat"
  | "send"
  | "store"
  | "play";

export interface Product {
  id: string;
  name: string;
  brand: Brand;
  pumpType: PumpType;
  image: string;
  imageAlt: string;
  /** Giá bán, đơn vị VND. */
  price: number;
  /** Giá niêm yết trước giảm, đơn vị VND. */
  originalPrice: number;
  warrantyLabel: string;
  highlight: string;
}

export interface TrustBadge {
  icon: IconName;
  title: string;
  description: string;
  tone: "brand" | "clinical";
}

export interface ComparisonRow {
  feature: string;
  medela: string;
  bololo: string;
  /** Tô màu giá trị: "clinical" cho bảo hành, "brand" cho giá. */
  tone?: "clinical" | "brand";
}

export interface Review {
  id: string;
  author: string;
  initials: string;
  rating: number;
  body: string;
  verifiedLabel: string;
}

export interface VideoReview {
  id: string;
  author: string;
  thumbnail: string;
  thumbnailAlt: string;
  /** URL nhúng (YouTube/Vimeo). Chưa có thì lightbox hiện fallback liên hệ. */
  videoUrl?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface WarrantyPerk {
  icon: IconName;
  title: string;
  description: string;
}

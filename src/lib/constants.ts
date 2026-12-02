import type {
  ComparisonRow,
  FaqItem,
  NavItem,
  Product,
  Review,
  SiteConfig,
  TrustBadge,
  VideoReview,
  WarrantyPerk,
} from "@/types";

export const siteConfig: SiteConfig = {
  name: "Shop Mẹ Nhím",
  description:
    "Máy hút sữa Medela & Bololo chính hãng, bảo hành 12 tháng, lỗi 1 đổi 1 trong 30 ngày. Tư vấn 1-1 miễn phí từ chuyên viên sữa mẹ.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  logo: "/images/logo.jpg",
  hotline: "0971102096",
  hotlineLabel: "0971 102 096",
  zaloUrl: "https://zalo.me/0971102096",
  storeAddress: "175 Định Công, Hoàng Mai, Hà Nội",
  openingHours: "8:00 - 21:00",
};

export const mainNav: NavItem[] = [
  { label: "Sản phẩm", href: "#catalog" },
  { label: "So sánh", href: "#compare" },
  { label: "Bảo hành", href: "#warranty" },
  { label: "Đánh giá", href: "#reviews" },
  { label: "Hỏi đáp", href: "#faq" },
];

export const heroContent = {
  badges: ["Đối tác Chính hãng Medela", "Đối tác Chính hãng Bololo"],
  title: "Hút Sữa Không Đau, Bảo Hành Chính Hãng",
  description:
    "Êm ái chuẩn bệnh viện & máy hút không dây siêu êm, được hơn 25.000 mẹ Việt tin dùng.",
  image: "/images/hero.jpg",
  imageAlt:
    "Mẹ Việt mặc máy hút sữa không dây dưới áo cardigan, bế con đang ngủ trong phòng ngập nắng",
  primaryCta: { label: "Mua Ngay", href: "#catalog" },
  secondaryCta: { label: "Tư Vấn Miễn Phí qua Zalo", href: "#consultation" },
  stats: [
    { value: "25.000+", label: "Mẹ đã tin dùng" },
    { value: "4.9/5", label: "Điểm đánh giá" },
    { value: "2h", label: "Giao nội thành Hà Nội" },
  ],
};

export const trustBadges: TrustBadge[] = [
  {
    icon: "verified",
    title: "100% Chính Hãng",
    description: "Nhập khẩu nguyên seal",
    tone: "clinical",
  },
  {
    icon: "shield",
    title: "Bảo Hành 12 Tháng",
    description: "Trung tâm bảo hành uỷ quyền",
    tone: "brand",
  },
  {
    icon: "refresh",
    title: "Lỗi 1 Đổi 1",
    description: "Trong 30 ngày đầu",
    tone: "clinical",
  },
  {
    icon: "truck",
    title: "Giao Hàng Hoả Tốc",
    description: "Nhận trong 2h tại nội thành Hà Nội",
    tone: "brand",
  },
];

export const brandFilters: { label: string; value: string }[] = [
  { label: "Tất cả", value: "all" },
  { label: "Medela", value: "medela" },
  { label: "Bololo", value: "bololo" },
  { label: "Máy không dây", value: "wearable" },
];

export const products: Product[] = [
  {
    id: "medela-swing-maxi",
    name: "Medela Swing Maxi Double",
    brand: "medela",
    pumpType: "electric",
    image: "/images/medela-swing-maxi.jpg",
    imageAlt:
      "Máy hút sữa đôi Medela Swing Maxi với hai phễu PersonalFit Flex, thân máy trắng vàng",
    price: 4_850_000,
    originalPrice: 5_700_000,
    warrantyLabel: "Bảo hành chính hãng 12 tháng",
    highlight: "Chuẩn y tế bệnh viện, 9 cấp độ hút 2 pha",
  },
  {
    id: "bololo-wearable-pro-s2",
    name: "Bololo Wearable Pro S2",
    brand: "bololo",
    pumpType: "wearable",
    image: "/images/bololo-wearable-pro-s2.jpg",
    imageAlt:
      "Cặp máy hút sữa không dây Bololo Wearable Pro S2 màu trắng ngọc trai viền vàng hồng",
    price: 2_390_000,
    originalPrice: 2_990_000,
    warrantyLabel: "Bảo hành chính hãng 12 tháng",
    highlight: "Rảnh tay hoàn toàn, chạy êm dưới 42 dB",
  },
  {
    id: "medela-freestyle",
    name: "Medela Freestyle Hands-Free",
    brand: "medela",
    pumpType: "wearable",
    image: "/images/medela-freestyle.jpg",
    imageAlt:
      "Máy hút sữa Medela Freestyle Hands-Free với cốc hứng siêu nhẹ và thân máy cảm ứng nhỏ gọn",
    price: 8_450_000,
    originalPrice: 9_390_000,
    warrantyLabel: "Bảo hành chính hãng 12 tháng",
    highlight: "Cốc hứng siêu nhẹ, điều khiển cảm ứng",
  },
  {
    id: "bololo-ultra-quiet",
    name: "Bololo Ultra-Quiet Double",
    brand: "bololo",
    pumpType: "electric",
    image: "/images/bololo-ultra-quiet.jpg",
    imageAlt:
      "Máy hút sữa đôi Bololo Ultra-Quiet với màn hình LED, đệm massage silicone và bình BPA-free",
    price: 1_890_000,
    originalPrice: 2_300_000,
    warrantyLabel: "Bảo hành chính hãng 12 tháng",
    highlight: "12 cấp độ hút, bình nhựa BPA-free",
  },
];

export const comparisonRows: ComparisonRow[] = [
  { feature: "Lực hút", medela: "9 cấp độ (2 pha)", bololo: "12 cấp độ" },
  { feature: "Độ ồn", medela: "< 45 dB", bololo: "< 42 dB" },
  { feature: "Thời lượng pin", medela: "1.5h – 2h", bololo: "2.5h (sạc Type-C)" },
  {
    feature: "Phân loại",
    medela: "Chuẩn y tế bệnh viện",
    bololo: "Không dây rảnh tay",
  },
  { feature: "Bảo hành", medela: "12 Tháng", bololo: "12 Tháng", tone: "clinical" },
  {
    feature: "Mức giá",
    medela: "Từ 4.850.000đ",
    bololo: "Từ 1.890.000đ",
    tone: "brand",
  },
];

export const warrantyPerks: WarrantyPerk[] = [
  {
    icon: "shield-check",
    title: "12 tháng bảo hành chính hãng",
    description:
      "Kích hoạt bằng số serial ngay khi nhận máy, tra cứu và bảo hành trực tiếp tại cửa hàng.",
  },
  {
    icon: "refresh",
    title: "Lỗi 1 đổi 1 trong 30 ngày",
    description:
      "Máy lỗi do nhà sản xuất được đổi mới nguyên seal, không mất phí kiểm tra.",
  },
  {
    icon: "headset",
    title: "Chuyên viên sữa mẹ đồng hành",
    description:
      "Hỗ trợ chọn đúng size phễu và lịch hút sữa 1-1 qua Zalo, miễn phí trọn vòng đời máy.",
  },
];

export const reviewSummary = {
  score: "4.9/5",
  rating: 5,
};

export const videoReviews: VideoReview[] = [
  {
    id: "minh-anh",
    author: "Chị Minh Anh (Cầu Giấy)",
    thumbnail: "/images/review-minh-anh.jpg",
    thumbnailAlt:
      "Mẹ Việt vui vẻ giới thiệu máy hút sữa không dây Bololo trong phòng khách ngập nắng",
  },
  {
    id: "thao-vy",
    author: "Chị Thảo Vy (Hà Nội)",
    thumbnail: "/images/review-thao-vy.jpg",
    thumbnailAlt:
      "Mẹ Việt mở hộp máy hút sữa Medela Swing Maxi trên bàn gỗ trong phòng sáng",
  },
];

export const reviews: Review[] = [
  {
    id: "huong-lan",
    author: "Hương Lan",
    initials: "HL",
    rating: 5,
    body: "Máy Bololo S2 chạy êm ru, mình hút sữa ngay cạnh con ngủ mà bé không hề giật mình. Giao hàng nội thành Hà Nội chưa đầy 2 tiếng, chuyên viên tư vấn qua Zalo chọn đúng size phễu rất tận tình!",
    verifiedLabel: "Mẹ đã mua hàng",
  },
];

export const consultationContent = {
  title: "Mẹ Cần Tư Vấn Chọn Máy?",
  description:
    "Để lại số điện thoại để nhận tư vấn 1-1 miễn phí từ chuyên viên sữa mẹ qua Zalo.",
  successMessage:
    "Cảm ơn mẹ! Chuyên viên của Shop Mẹ Nhím sẽ liên hệ qua Zalo trong vòng 10 phút.",
  brandOptions: [
    { value: "unsure", label: "Thương hiệu quan tâm: Tư vấn giúp tôi" },
    { value: "medela", label: "Medela (Chuẩn y tế / Freestyle)" },
    { value: "bololo", label: "Bololo (Không dây / Siêu êm)" },
  ],
};

export const faqItems: FaqItem[] = [
  {
    question: "Làm sao biết máy là hàng chính hãng?",
    answer:
      "Mỗi máy đều còn nguyên seal nhà sản xuất, có tem chống hàng giả và số serial kích hoạt được tại trung tâm bảo hành uỷ quyền. Mẹ có thể yêu cầu nhân viên quay video mở hộp trước khi giao.",
  },
  {
    question: "Nên chọn máy hút đôi hay máy không dây?",
    answer:
      "Máy hút đôi chuẩn y tế cho lực hút mạnh và ổn định, phù hợp khi mẹ cần kích sữa trong những tuần đầu. Máy không dây gọn, rảnh tay, phù hợp mẹ đã ổn định sữa và cần hút khi đi làm hoặc chăm con.",
  },
  {
    question: "Mua rồi có được hỗ trợ chọn size phễu không?",
    answer:
      "Có. Chuyên viên sữa mẹ sẽ hướng dẫn mẹ đo đường kính đầu ti qua Zalo và gửi đúng size phễu kèm máy, đổi size miễn phí trong 30 ngày đầu nếu chưa vừa.",
  },
  {
    question: "Bao lâu thì nhận được máy?",
    answer:
      "Nội thành Hà Nội giao hoả tốc trong 2 giờ. Các tỉnh thành khác nhận hàng trong 1-3 ngày làm việc, kiểm tra hàng trước khi thanh toán.",
  },
  {
    question: "Máy có bảo hành khi mẹ đã dùng rồi không?",
    answer:
      "Bảo hành 12 tháng áp dụng cho lỗi nhà sản xuất kể từ ngày kích hoạt serial. Riêng 30 ngày đầu, máy lỗi được đổi mới nguyên seal theo chính sách lỗi 1 đổi 1.",
  },
];

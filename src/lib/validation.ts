/**
 * Luật kiểm tra dữ liệu form tư vấn. Tách khỏi component để sửa luật mà
 * không đụng vào JSX, và để dùng lại được nếu sau này có validate phía server.
 */

export interface ValidationResult {
  /** Giá trị đã chuẩn hoá khi hợp lệ (bỏ khoảng trắng thừa / chuẩn số ĐT). */
  value: string;
  /** Thông báo lỗi tiếng Việt, `null` nghĩa là hợp lệ. */
  error: string | null;
}

/** Bỏ dấu tiếng Việt để kiểm tra nguyên âm, không dùng để hiển thị. */
function removeDiacritics(input: string): string {
  return input
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}

/** Chỉ cho chữ cái (mọi ngôn ngữ), khoảng trắng, dấu nháy, chấm, gạch nối. */
const NAME_ALLOWED = /^[\p{L}\s'.-]+$/u;

/** 4 ký tự giống nhau liên tiếp — dấu hiệu gõ đại cho xong. */
const KEYBOARD_MASH = /(.)\1{3,}/u;

/**
 * 4 phụ âm liền nhau. Tiếng Việt nhiều nhất là 3 ("ngh" trong Nghiêm), nên
 * chuỗi dài hơn gần như chắc chắn là gõ bừa ("zxcvb", "qwrtp").
 */
const CONSONANT_RUN = /[bcdfghjklmnpqrstvwxz]{4,}/;

export function validateFullName(raw: string): ValidationResult {
  const value = raw.trim().replace(/\s+/g, " ");

  if (!value) {
    return { value, error: "Mẹ vui lòng nhập họ và tên." };
  }

  if (value.length < 3) {
    return { value, error: "Họ tên quá ngắn, mẹ nhập đầy đủ giúp shop nhé." };
  }

  if (value.length > 60) {
    return { value, error: "Họ tên không vượt quá 60 ký tự." };
  }

  if (!NAME_ALLOWED.test(value)) {
    return {
      value,
      error: "Họ tên chỉ gồm chữ cái, không chứa số hay ký tự đặc biệt.",
    };
  }

  const plain = removeDiacritics(value).toLowerCase();

  if (!/[aeiouy]/.test(plain)) {
    return { value, error: "Họ tên chưa hợp lệ, mẹ kiểm tra lại giúp shop." };
  }

  if (KEYBOARD_MASH.test(plain) || CONSONANT_RUN.test(plain)) {
    return { value, error: "Họ tên chưa hợp lệ, mẹ kiểm tra lại giúp shop." };
  }

  if (value.split(" ").length < 2) {
    return {
      value,
      error: "Mẹ nhập cả họ và tên giúp shop (vd: Nguyễn Thị Ngọc).",
    };
  }

  return { value, error: null };
}

/**
 * Chuẩn hoá số về dạng `0xxxxxxxxx` và kiểm tra đầu số di động Việt Nam
 * (03, 05, 07, 08, 09). Số cố định 02x bị từ chối vì shop tư vấn qua Zalo.
 */
export function validatePhone(raw: string): ValidationResult {
  const compact = raw.replace(/[\s.()‐-―-]/g, "");

  if (!compact) {
    return { value: "", error: "Mẹ vui lòng nhập số điện thoại." };
  }

  if (!/^\+?\d+$/.test(compact)) {
    return {
      value: compact,
      error: "Số điện thoại chỉ gồm chữ số, mẹ kiểm tra lại giúp shop.",
    };
  }

  let digits = compact;
  if (digits.startsWith("+84")) digits = `0${digits.slice(3)}`;
  else if (digits.startsWith("84") && digits.length > 10) {
    digits = `0${digits.slice(2)}`;
  }

  if (!/^0\d{9}$/.test(digits)) {
    return {
      value: digits,
      error: "Số điện thoại phải có 10 số, bắt đầu bằng 0 (vd: 0971 102 096).",
    };
  }

  if (!/^0[35789]/.test(digits)) {
    return {
      value: digits,
      error: "Đây chưa phải đầu số di động hợp lệ (03, 05, 07, 08, 09).",
    };
  }

  return { value: digits, error: null };
}

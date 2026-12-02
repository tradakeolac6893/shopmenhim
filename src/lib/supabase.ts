/**
 * Supabase client cho phía server (Server Action / Route Handler).
 *
 * Ưu tiên secret key (service_role) nếu có — key này bỏ qua RLS nên tuyệt đối
 * KHÔNG import file này vào Client Component. Chưa cấu hình secret key thì
 * dùng publishable key: bảng `consultation_requests` chỉ có policy INSERT nên
 * key đó ghi được đăng ký mới, không đọc/sửa/xoá được dữ liệu khách.
 */

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cached: SupabaseClient | null = null;

export function getSupabaseServerClient(): SupabaseClient {
  if (cached) return cached;

  const url = process.env.SUPABASE_URL;
  const key =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Thiếu SUPABASE_URL hoặc khoá Supabase (SUPABASE_SECRET_KEY / " +
        "SUPABASE_PUBLISHABLE_KEY) — xem .env.example.",
    );
  }

  cached = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return cached;
}

"use server";

/**
 * Nhận form "Đăng Ký Tư Vấn Miễn Phí" và lưu vào bảng
 * `public.consultation_requests` trên Supabase.
 *
 * Validate lại toàn bộ ở server: client có thể bị bỏ qua (tắt JS, gọi trực
 * tiếp action), nên luật trong `@/lib/validation` phải chạy cả hai phía.
 */

import { after } from "next/server";
import { consultationContent, siteConfig } from "@/lib/constants";
import { sendConsultationNotification } from "@/lib/email";
import { getSupabaseServerClient } from "@/lib/supabase";
import { validateFullName, validatePhone } from "@/lib/validation";

export interface ConsultationInput {
  name: string;
  phone: string;
  brand: string;
  note: string;
}

export interface ConsultationResult {
  ok: boolean;
  /** Lỗi theo từng ô, để form tô đỏ đúng chỗ. */
  fieldErrors?: { name?: string; phone?: string };
  /** Lỗi chung (mất mạng, DB lỗi) kèm hướng liên hệ thay thế. */
  formError?: string;
}

const BRAND_VALUES = consultationContent.brandOptions.map(
  (option) => option.value,
);

const NOTE_MAX_LENGTH = 200;

export async function submitConsultation(
  input: ConsultationInput,
): Promise<ConsultationResult> {
  const nameResult = validateFullName(input.name ?? "");
  const phoneResult = validatePhone(input.phone ?? "");

  if (nameResult.error || phoneResult.error) {
    return {
      ok: false,
      fieldErrors: {
        name: nameResult.error ?? undefined,
        phone: phoneResult.error ?? undefined,
      },
    };
  }

  // Giá trị lạ (form bị sửa tay) được quy về "Tư vấn giúp tôi" thay vì chặn
  // khách — thương hiệu chỉ là thông tin phụ.
  const brand = BRAND_VALUES.includes(input.brand) ? input.brand : "unsure";

  const note = (input.note ?? "").trim().slice(0, NOTE_MAX_LENGTH);

  try {
    const supabase = getSupabaseServerClient();

    // `created_at` do DB tự điền (default now()) — đó là thời điểm đăng ký.
    const { error } = await supabase.from("consultation_requests").insert({
      full_name: nameResult.value,
      phone: phoneResult.value,
      brand,
      note: note || null,
    });

    if (error) throw error;
  } catch (error) {
    console.error("[consultation] Lưu đăng ký tư vấn thất bại:", error);

    return {
      ok: false,
      formError: `Hệ thống đang lỗi, mẹ gọi giúp shop số ${siteConfig.hotline} hoặc nhắn Zalo nhé.`,
    };
  }

  // Mail chạy sau khi đã trả lời khách nên không làm form chậm đi, và lỗi gửi
  // mail không được phép huỷ một đăng ký đã lưu thành công — dữ liệu vẫn nằm
  // trong DB để shop xem lại.
  after(async () => {
    try {
      await sendConsultationNotification({
        name: nameResult.value,
        phone: phoneResult.value,
        brand,
        note: note || null,
        submittedAt: new Date(),
      });
    } catch (error) {
      console.error("[consultation] Gửi mail thông báo thất bại:", error);
    }
  });

  return { ok: true };
}

/**
 * Gửi mail thông báo đăng ký tư vấn qua Resend (HTTP API, không cần SMTP).
 *
 * Chỉ chạy phía server — `RESEND_API_KEY` không có tiền tố `NEXT_PUBLIC_` nên
 * không bao giờ lọt ra bundle của trình duyệt.
 */

import { consultationContent, siteConfig } from "@/lib/constants";

export interface ConsultationLead {
  name: string;
  phone: string;
  brand: string;
  note: string | null;
  /** Thời điểm đăng ký; bản chính thức nằm ở cột `created_at` trong DB. */
  submittedAt: Date;
}

/** Địa chỉ gửi mặc định của Resend — dùng được ngay khi chưa có tên miền riêng. */
const DEFAULT_FROM = "Shop Me Nhim <onboarding@resend.dev>";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/** Chặn ký tự HTML từ dữ liệu khách nhập, tránh vỡ layout mail. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function brandLabel(value: string): string {
  const option = consultationContent.brandOptions.find(
    (item) => item.value === value,
  );

  return option?.label ?? value;
}

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(date);
}

function buildHtml(lead: ConsultationLead): string {
  const rows: Array<[string, string]> = [
    ["Họ và tên", escapeHtml(lead.name)],
    [
      "Điện thoại / Zalo",
      `<a href="tel:${lead.phone}" style="color:#0f766e;font-weight:600">${lead.phone}</a>`,
    ],
    ["Thương hiệu quan tâm", escapeHtml(brandLabel(lead.brand))],
    ["Ghi chú", lead.note ? escapeHtml(lead.note) : "(không có)"],
    ["Thời gian đăng ký", formatTime(lead.submittedAt)],
  ];

  const cells = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#6b7280;white-space:nowrap">${label}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#111827"><strong>${value}</strong></td>
        </tr>`,
    )
    .join("");

  return `<div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;max-width:560px;margin:0 auto;padding:24px">
    <h1 style="font-size:18px;color:#111827;margin:0 0 4px">Có mẹ vừa đăng ký tư vấn</h1>
    <p style="font-size:14px;color:#6b7280;margin:0 0 16px">Gửi từ form trên ${escapeHtml(siteConfig.name)}.</p>
    <table style="width:100%;border-collapse:collapse;font-size:14px">${cells}</table>
    <p style="font-size:13px;color:#6b7280;margin:16px 0 0">Mẹ đang chờ chuyên viên gọi lại trong 10 phút như cam kết trên trang.</p>
  </div>`;
}

function buildText(lead: ConsultationLead): string {
  return [
    "Có mẹ vừa đăng ký tư vấn",
    `Họ và tên: ${lead.name}`,
    `Điện thoại / Zalo: ${lead.phone}`,
    `Thương hiệu quan tâm: ${brandLabel(lead.brand)}`,
    `Ghi chú: ${lead.note || "(không có)"}`,
    `Thời gian đăng ký: ${formatTime(lead.submittedAt)}`,
  ].join("\n");
}

/**
 * Ném lỗi khi gửi thất bại — nơi gọi tự quyết định có chặn khách hay không.
 */
export async function sendConsultationNotification(
  lead: ConsultationLead,
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONSULTATION_NOTIFY_TO;

  if (!apiKey || !to) {
    throw new Error(
      "Thiếu RESEND_API_KEY hoặc CONSULTATION_NOTIFY_TO — xem .env.example.",
    );
  }

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONSULTATION_NOTIFY_FROM || DEFAULT_FROM,
      to: [to],
      subject: `[Đăng ký tư vấn] ${lead.name} - ${lead.phone}`,
      html: buildHtml(lead),
      text: buildText(lead),
    }),
  });

  if (!response.ok) {
    throw new Error(
      `Resend trả về ${response.status}: ${await response.text()}`,
    );
  }
}

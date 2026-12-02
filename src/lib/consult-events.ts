/**
 * Cầu nối giữa hai client leaf rời nhau: `ProductGrid` (nút "Nhận báo giá")
 * và `ConsultationForm`. Dùng CustomEvent trên `window` thay vì Context để
 * không phải bọc một provider client quanh cây server component.
 */

export const CONSULT_PREFILL_EVENT = "mamacare:consult-prefill";

export interface ConsultPrefillDetail {
  /** Tên máy mẹ đang quan tâm, điền sẵn vào ghi chú của form. */
  productName: string;
  /** Hãng tương ứng, chọn sẵn trong dropdown. */
  brand: string;
}

export function requestConsult(detail: ConsultPrefillDetail): void {
  window.dispatchEvent(
    new CustomEvent<ConsultPrefillDetail>(CONSULT_PREFILL_EVENT, { detail }),
  );
  document
    .getElementById("consultation")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function onConsultPrefill(
  handler: (detail: ConsultPrefillDetail) => void,
): () => void {
  const listener = (event: Event) => {
    handler((event as CustomEvent<ConsultPrefillDetail>).detail);
  };

  window.addEventListener(CONSULT_PREFILL_EVENT, listener);
  return () => window.removeEventListener(CONSULT_PREFILL_EVENT, listener);
}

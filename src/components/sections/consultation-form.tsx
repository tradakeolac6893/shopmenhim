"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { submitConsultation } from "@/app/actions/consultation";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, describedById } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { onConsultPrefill } from "@/lib/consult-events";
import { consultationContent, siteConfig } from "@/lib/constants";
import { validateFullName, validatePhone } from "@/lib/validation";

type FieldName = "name" | "phone";
type Errors = Partial<Record<FieldName, string>>;

/** Lời cảm ơn hiện bao lâu trước khi form trống quay lại. */
const SUCCESS_VISIBLE_MS = 10_000;

export function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [brand, setBrand] = useState("unsure");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  /** Lỗi chung khi không lưu được (mất mạng, DB lỗi). */
  const [formError, setFormError] = useState<string | null>(null);
  /** Chỉ hiện lỗi sau lần submit đầu hoặc khi mẹ rời khỏi ô. */
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [isSending, startSending] = useTransition();

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function clearResetTimer() {
    if (!resetTimer.current) return;
    clearTimeout(resetTimer.current);
    resetTimer.current = null;
  }

  // Dọn timer khi component rời màn hình.
  useEffect(() => clearResetTimer, []);

  // Nhận tên máy từ nút "Nhận Báo Giá" ở catalog.
  useEffect(
    () =>
      onConsultPrefill(({ productName, brand: prefilledBrand }) => {
        clearResetTimer();
        setSubmitted(false);
        setFormError(null);
        setBrand(prefilledBrand);
        setNote(`Mẹ quan tâm: ${productName}`);
        nameRef.current?.focus({ preventScroll: true });
      }),
    [],
  );

  function runValidation(): Errors {
    const next: Errors = {};
    const nameResult = validateFullName(name);
    const phoneResult = validatePhone(phone);

    if (nameResult.error) next.name = nameResult.error;
    if (phoneResult.error) next.phone = phoneResult.error;

    return next;
  }

  /** Kiểm lại một ô khi nó đã "touched", để lỗi biến mất ngay lúc sửa đúng. */
  function revalidate(field: FieldName, value: string) {
    if (!touched[field]) return;

    const result =
      field === "name" ? validateFullName(value) : validatePhone(value);

    setErrors((previous) => ({
      ...previous,
      [field]: result.error ?? undefined,
    }));
  }

  /** Đăng ký đã lưu xong: dọn form, khoe lời cảm ơn rồi trả form về như cũ. */
  function handleSaved() {
    setName("");
    setPhone("");
    setBrand("unsure");
    setNote("");
    setErrors({});
    setTouched({});
    setFormError(null);
    setSubmitted(true);

    clearResetTimer();
    resetTimer.current = setTimeout(() => {
      resetTimer.current = null;
      setSubmitted(false);
    }, SUCCESS_VISIBLE_MS);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    const nextErrors = runValidation();
    setTouched({ name: true, phone: true });
    setErrors(nextErrors);
    setFormError(null);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return;
    }

    startSending(async () => {
      const result = await submitConsultation({ name, phone, brand, note });

      if (result.ok) {
        handleSaved();
        return;
      }

      // Server validate chặt hơn client thì trả lỗi về đúng ô.
      setErrors(result.fieldErrors ?? {});
      setFormError(result.formError ?? null);

      if (result.fieldErrors?.name) nameRef.current?.focus();
      else if (result.fieldErrors?.phone) phoneRef.current?.focus();
    });
  }

  if (submitted) {
    return (
      <p
        role="status"
        className="flex items-center gap-2 rounded-card border border-line bg-surface p-4 text-label-md text-clinical"
      >
        <Icon name="verified" size={20} />
        {consultationContent.successMessage}
      </p>
    );
  }

  return (
    <form className="flex flex-col gap-3" noValidate onSubmit={handleSubmit}>
      <Field
        label="Họ và tên của mẹ"
        htmlFor="consult-name"
        srOnlyLabel
        error={errors.name}
      >
        <Input
          ref={nameRef}
          id="consult-name"
          name="name"
          type="text"
          value={name}
          autoComplete="name"
          placeholder="Họ và tên của mẹ (vd: Nguyễn Thị Ngọc)"
          aria-required="true"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? describedById("consult-name") : undefined}
          onChange={(event) => {
            setName(event.target.value);
            revalidate("name", event.target.value);
          }}
          onBlur={() => {
            setTouched((previous) => ({ ...previous, name: true }));
            setErrors((previous) => ({
              ...previous,
              name: validateFullName(name).error ?? undefined,
            }));
          }}
        />
      </Field>

      <Field
        label="Số điện thoại hoặc Zalo"
        htmlFor="consult-phone"
        srOnlyLabel
        error={errors.phone}
      >
        <Input
          ref={phoneRef}
          id="consult-phone"
          name="phone"
          type="tel"
          value={phone}
          inputMode="tel"
          autoComplete="tel"
          maxLength={15}
          placeholder="Số điện thoại / Zalo (vd: 0909 123 456)"
          aria-required="true"
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={
            errors.phone ? describedById("consult-phone") : undefined
          }
          onChange={(event) => {
            setPhone(event.target.value);
            revalidate("phone", event.target.value);
          }}
          onBlur={() => {
            setTouched((previous) => ({ ...previous, phone: true }));
            setErrors((previous) => ({
              ...previous,
              phone: validatePhone(phone).error ?? undefined,
            }));
          }}
        />
      </Field>

      <Field label="Thương hiệu quan tâm" htmlFor="consult-brand" srOnlyLabel>
        <Select
          id="consult-brand"
          name="brand"
          value={brand}
          onChange={(event) => setBrand(event.target.value)}
        >
          {consultationContent.brandOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </Field>

      <Field label="Ghi chú cho chuyên viên" htmlFor="consult-note" srOnlyLabel>
        <Input
          id="consult-note"
          name="note"
          type="text"
          value={note}
          maxLength={200}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Ghi chú (vd: bé 2 tuần, cần kích sữa)"
        />
      </Field>

      <Button type="submit" size="lg" className="w-full" disabled={isSending}>
        <Icon name="send" />
        {isSending ? "Đang gửi..." : "Đăng Ký Tư Vấn Miễn Phí"}
      </Button>

      {formError ? (
        <p role="alert" className="text-body-sm font-medium text-error">
          {formError}
        </p>
      ) : null}

      <p className="text-body-sm text-ink-soft">
        {siteConfig.name} chỉ dùng số điện thoại để tư vấn, không chia sẻ cho
        bên thứ ba.
      </p>
    </form>
  );
}

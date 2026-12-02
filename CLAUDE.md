# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Dev server (Turbopack) on http://localhost:3000
npm run build      # Production build — also runs type-checking
npm run start      # Serve the production build
npm run lint       # ESLint (flat config, eslint-config-next)
npm run typecheck  # tsc --noEmit
```

No test runner is installed. If tests are added, document the single-test
invocation here.

## Next.js 16 caveats

This project runs **Next.js 16.4.6 / React 19.3** — newer than most training
data. `AGENTS.md` (auto-generated and rewritten by `next dev`) points at the
version-accurate docs bundled in `node_modules/next/dist/docs/`. Read those
before using an unfamiliar API rather than relying on recall of Next 13–15
conventions.

Two settings in `next.config.ts` change how code must be written:

- **`cacheComponents: true`** — unstable values (`new Date()`, `Math.random()`,
  `headers()`, …) throw at prerender time instead of silently opting the route
  into dynamic rendering. Fix by adding `"use cache"` to the component (it then
  becomes `async`), by awaiting `connection()` for request-time rendering, or by
  moving the value to the client. `src/components/layout/site-footer.tsx` is the
  worked example — it uses `"use cache"` for the copyright year.
- **`partialPrefetching: true`** — static shells prefetch independently of
  dynamic holes; keep `Suspense` boundaries around anything request-dependent.

Route-prop types like `LayoutProps<"/">` and `PageProps<"/">` are **globals
generated into `.next/types`**, not imports. `npm run typecheck` fails with
`Cannot find name 'LayoutProps'` on a clean checkout until `npm run build` (or
`next dev`) has generated them once.

## Architecture

Single-route marketing site. The composition chain is deliberately shallow:

```
src/app/layout.tsx   → fonts + metadata + <SiteHeader/> … <SiteFooter/>
src/app/page.tsx     → composes <Hero/> and <Features/> only
```

- `src/components/sections/` — full-width page sections. Each owns its own
  vertical rhythm and `id` anchor; `page.tsx` adds no wrapper markup.
- `src/components/layout/` — site chrome rendered once by the root layout.
- `src/components/ui/` — presentational primitives. `Container` is the single
  source of horizontal gutters and max-width; sections wrap content in it rather
  than setting their own padding.
- `src/lib/constants.ts` — `siteConfig`, nav items, and section copy. Sections
  read content from here and stay presentational, so editing marketing copy
  never means touching JSX. `siteConfig.url` feeds `metadataBase` and reads
  `NEXT_PUBLIC_SITE_URL` (see `.env.example`).
- `src/types/index.ts` — only types reused across folders. Feature-local types
  belong beside their component.

### Consultation leads (Supabase)

`ConsultationForm` posts to the `submitConsultation` Server Action in
`src/app/actions/consultation.ts`, which re-runs `src/lib/validation.ts` server
side and inserts into `public.consultation_requests` (Supabase project
`vsccmhepstdxknehwwon`). `created_at` is the DB default (`now()`), i.e. the
moment the mother submitted.

`src/lib/supabase.ts` prefers `SUPABASE_SECRET_KEY` (service role) and falls
back to `SUPABASE_PUBLISHABLE_KEY`. Both are server-only — never prefix either
with `NEXT_PUBLIC_`. Deploys must set at least one, or every submit fails with
the generic "Hệ thống đang lỗi" message.

After a successful insert the action schedules a Resend notification with
`after()` from `next/server`, so the mail never delays the mother's response and
a send failure never fails a lead that is already stored. `src/lib/email.ts`
posts to the Resend HTTP API (no SMTP dependency) using `RESEND_API_KEY`,
`CONSULTATION_NOTIFY_TO` and the optional `CONSULTATION_NOTIFY_FROM`. With no
verified domain, `from` must stay `onboarding@resend.dev`, which only delivers
to the Resend account owner's own address.

RLS on the table allows only `INSERT` (policy `Public can submit consultation
requests`, `with check (status = 'new')`); reads, updates and deletes need the
service role. Table-level `GRANT`s had to be added by hand — a table created
through the MCP migration tool starts with no privileges for `anon`,
`authenticated` or even `service_role`, which surfaces as PostgREST error
`42501 permission denied` rather than an RLS error.

## Conventions

- Files are `kebab-case`; every component is a **named** `PascalCase` export
  (no default exports outside `src/app/`).
- Server Components by default. Nothing is `"use client"` yet — add it only for
  state, effects or browser APIs, and push it to the smallest leaf.
- Import via the `@/` alias (`@/components/ui/button`); no `../../` climbing.
- Compose class names with `cn()` from `@/lib/utils` (clsx + tailwind-merge) so
  a caller's `className` can override internal utilities.
- Tailwind v4 is configured in CSS, not JS: design tokens live in the `@theme
  inline` block of `src/app/globals.css`. There is no `tailwind.config.ts` —
  add tokens as CSS variables there. Colors go through the `background` /
  `foreground` tokens (which already handle dark mode via
  `prefers-color-scheme`) rather than hard-coded palette values.

## Quy chuẩn Code & Kiến trúc (Bắt buộc tuân thủ)

### 1. Quy tắc đặt tên (Naming Conventions)
- **Tên biến & Hàm (camelCase):** Phải mang ý nghĩa rõ ràng, phản ánh đúng dữ liệu hoặc hành động. Tuyệt đối KHÔNG viết tắt tối nghĩa (ví dụ: dùng `customerPhoneNumber` thay vì `custPhone` hay `cpn`; dùng `calculateTotalOrderPrice` thay vì `calcPrice`).
- **Biến Boolean:** Luôn bắt đầu bằng các tiền tố khẳng định như `is`, `has`, `should`, `can` (ví dụ: `isSubmitting`, `hasDiscount`, `canCheckout`).
- **Hằng số (UPPER_SNAKE_CASE):** Dùng cho các giá trị cấu hình cố định (ví dụ: `MAX_UPLOAD_SIZE_MB`, `DEFAULT_PAGE_SIZE`).
- **File & Component:**
  - React Components: Dùng `PascalCase` (ví dụ: `ProductCard.tsx`, `ContactModal.tsx`).
  - Các file tiện ích, hooks, API, config: Dùng `kebab-case` (ví dụ: `format-currency.ts`, `use-cart.ts`).
- **Ngôn ngữ trong code:** Toàn bộ tên biến, tên hàm, tên file và cấu trúc thư mục dùng **tiếng Anh**. Phần giải thích logic phức tạp (comment) và nội dung hiển thị giao diện (UI text) dùng **tiếng Việt**.

### 2. Nguyên tắc viết Code sạch (Clean Code)
- **Single Responsibility (Đơn trách nhiệm):** Mỗi hàm chỉ làm một nhiệm vụ duy nhất, độ dài lý tưởng dưới 30–40 dòng. Mỗi file Component không vượt quá 200 dòng; nếu dài hơn phải chủ động tách nhỏ thành các sub-components.
- **Tránh lồng ghép sâu (Early Return):** Ưu tiên kiểm tra điều kiện lỗi và `return` sớm để tránh cấu trúc `if-else` lồng nhau quá 2 cấp.
- **Không dùng Magic Numbers / Magic Strings:** Mọi con số hoặc chuỗi cố định dùng trong logic phải được khai báo thành hằng số có tên rõ nghĩa.
- **TypeScript nghiêm ngặt:** Tuyệt đối KHÔNG dùng kiểu `any`. Mọi dữ liệu đầu vào/đầu ra của hàm, props của component và API response đều phải định nghĩa `interface` hoặc `type` rõ ràng.

### 3. Quy trình làm việc với tôi
- **Giữ nguyên code cũ:** Khi sửa một tính năng, chỉ chỉnh sửa đúng phần liên quan, không tự ý viết lại hoặc xóa các đoạn code đang chạy ổn định nếu chưa hỏi.
- **Tư duy Tech Lead:** Nếu phát hiện yêu cầu của tôi có thể gây lỗ hổng bảo mật, chậm hiệu năng hoặc sai logic nghiệp vụ, hãy cảnh báo và đề xuất phương án tối ưu hơn trước khi viết code.
- **Không tự ý cài thư viện:** Luôn hỏi ý kiến tôi trước khi chạy lệnh cài thêm bất kỳ package ngoài nào.
# Devfolio — Testing Report

## 1. Backend Automated Tests (`npm --prefix Backend test`)
- **Command**: `node --test`
- **Result**: **11 passed, 0 failed, 0 skipped**
- **Coverage**:
  - `tests/security.test.js`: Image magic-byte signature validation, spoofed MIME rejection, Razorpay payment verification & idempotency, nested `portfolioContent` & `theme.accent` validation, custom website `inquirySchema` validation.
  - `tests/phases.test.js`: Auth & Email OTP lifecycle (signup, duplicate signup `409`, unverified signin `403`, invalid/expired OTP `400`, valid verify, wrong password `401`, forgot/reset password with `sessionVersion` bump, signout `204`, unauthorized `401`), Razorpay sandbox order creation/verify/amount mismatch/webhook signature/idempotency, Cloudinary upload validation & user-scoped folder, and portfolio ownership `404`.

## 2. Frontend Unit & Component Tests (`npm --prefix Frontend test`)
- **Command**: `vitest run`
- **Result**: **6 passed, 0 failed** (2 test files)
- **Coverage**:
  - `src/test/seo-meta.test.js`: `injectPortfolioMeta` crawler HTML injection (title, description, canonical, OG, Twitter, JSON-LD, XSS escaping, 404 `noindex`).
  - `src/test/components.test.jsx`: `Navbar` navigation links, `Footer` Lalit Saini portfolio & custom website links, `TemplatesPage` filtering/search/preview modal, `CustomWebsiteDevelopment` validation & submission.

## 3. Frontend Browser E2E & Responsive Verification (`npm --prefix Frontend run test:e2e`)
- **Command**: `playwright test` (against `vite preview` with isolated in-memory API mocks)
- **Result**: **1 passed (20 journeys + responsive overflow + zero page/console errors)**
- **Verified**: Homepage hero tabs, Header/Footer links, Templates filters/search/modal, Resume Builder editing/switching/PDF export button, Website Builder accent color/save/publish, Public `/p/:slug` rendering & metadata, Custom Website Development inquiry validation & submission, Admin Inquiries tab & status update, Logout & protected `/dashboard` redirect, and 1440px / 375px / 320px zero horizontal overflow.

## 4. Lint & Production Build
- `npm --prefix Frontend run lint`: **0 errors**
- `npm --prefix Frontend run build`: **Passed** (`vite build`)

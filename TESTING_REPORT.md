# Devfolio — Testing Report

## 1. Backend Automated Tests (`npm --prefix Backend test`)
- **Command**: `node --test`
- **Result**: **11 passed, 0 failed, 0 skipped**
- **Coverage**:
  - `tests/security.test.js`: Image magic-byte signature validation, spoofed MIME rejection, Razorpay payment verification & idempotency, nested `portfolioContent` & `theme.accent` validation, custom website `inquirySchema` validation.
  - `tests/phases.test.js`: Auth & Email OTP lifecycle (signup, duplicate `409`, unverified `403`, invalid/expired OTP `400`, valid verify, wrong password `401`, forgot/reset password with `sessionVersion` bump, signout `204`, unauthorized `401`), Razorpay sandbox order creation/verify/amount mismatch/webhook signature/idempotency, Cloudinary upload validation & user-scoped folder, and portfolio ownership `404`.

## 2. Frontend Unit & Component Tests (`npm --prefix Frontend test`)
- **Command**: `vitest run`
- **Result**: **6 passed, 0 failed, 0 skipped** (2 test files)
- **Coverage**:
  - `src/test/seo-meta.test.js`: `injectPortfolioMeta` crawler HTML injection (title, description, canonical, OG, Twitter, JSON-LD, XSS escaping, 404 `noindex`).
  - `src/test/components.test.jsx`: `Navbar` navigation links, `Footer` Lalit Saini portfolio & custom website links, `TemplatesPage` filtering/search/preview modal, `CustomWebsiteDevelopment` validation & submission.

## 3. Frontend Browser E2E & Responsive Verification (`npm --prefix Frontend run test:e2e`)
- **Command**: `playwright test` (against `vite preview` production `dist/` build with isolated in-memory API mocks)
- **Result**: **1 passed, 0 failed, 0 skipped** (15.1s)
- **Verified**:
  - Homepage hero tabs, Header/Footer navigation, SEO metadata (`<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:title`, `og:url`) on `/`, `/p/aarav-e2e`, and `/custom-website-development`.
  - Templates gallery filters, search, and Preview modal.
  - Resume Builder editing, template switching, and PDF export trigger.
  - Website Builder accent customization, save, publish, and public `/p/:slug` page.
  - Custom Website Development inquiry validation & submission, plus Admin Inquiries tab & status update.
  - Full Auth flows (Signup -> Email OTP Verify -> Dashboard, Non-Admin `/admin` access restriction -> `/dashboard`, Forgot Password -> Reset Password, Signout -> `/signin` redirect).
  - Desktop (`1440x900`) and Mobile (`375x812`, `320x568`) zero horizontal overflow and zero unexpected console/page errors.
- **Artifacts**: `playwright-report/index.html` and screenshots (`home.png`, `templates-modal.png`, `resume-builder.png`, `custom-website.png`) in `test-results/screenshots/`.

## 4. Lint & Production Build
- `npm --prefix Frontend run lint`: **0 errors**
- `npm --prefix Frontend run build`: **Passed** (`vite build`)

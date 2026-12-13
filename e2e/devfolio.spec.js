import { test, expect } from '@playwright/test';

test.describe('Devfolio E2E Production Verification', () => {
  test('Public journeys, SEO metadata, templates, builders, inquiry, auth flows, admin access, and responsive checks', async ({ page }) => {
    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        if (!text.includes('401 (Unauthorized)') && !text.includes('403 (Forbidden)')) {
          consoleErrors.push(text);
        }
      }
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    let currentUser = { id: 'u1', name: 'Test Admin', email: 'admin@example.com', plan: 'free', role: 'admin' };
    const portfolios = [];
    const inquiries = [];

    await page.route('**/api/**', async (route) => {
      const url = new URL(route.request().url());
      const path = url.pathname;
      const method = route.request().method();

      if (path === '/api/auth/me') {
        if (!currentUser) return route.fulfill({ status: 401, json: { error: 'Please sign in to continue.' } });
        return route.fulfill({ status: 200, json: { user: currentUser } });
      }
      if (path === '/api/auth/signup' && method === 'POST') {
        const body = route.request().postDataJSON();
        return route.fulfill({ status: 201, json: { message: 'Enter the six-digit code we sent to your email.', email: body.email } });
      }
      if (path === '/api/auth/verify-email' && method === 'POST') {
        const body = route.request().postDataJSON();
        currentUser = { id: 'u2', name: 'Standard User', email: body.email, plan: 'free', role: 'user' };
        return route.fulfill({ status: 200, json: { user: currentUser } });
      }
      if (path === '/api/auth/signin' && method === 'POST') {
        const body = route.request().postDataJSON();
        currentUser = { id: 'u2', name: 'Standard User', email: body.email, plan: 'free', role: 'user' };
        return route.fulfill({ status: 200, json: { user: currentUser } });
      }
      if (path === '/api/auth/forgot-password' && method === 'POST') {
        return route.fulfill({ status: 200, json: { message: 'If an account exists for that email, a password reset code has been sent.' } });
      }
      if (path === '/api/auth/reset-password' && method === 'POST') {
        return route.fulfill({ status: 200, json: { message: 'Password updated. Sign in with your new password.' } });
      }
      if (path === '/api/auth/signout' && method === 'POST') {
        currentUser = null;
        return route.fulfill({ status: 204, body: '' });
      }
      if (path === '/api/billing/plan') {
        return route.fulfill({ status: 200, json: { enabled: false, amount: 49900, currency: 'INR', interval: 'one time' } });
      }
      if (path === '/api/portfolios' && method === 'GET') {
        if (!currentUser) return route.fulfill({ status: 401, json: { error: 'Please sign in to continue.' } });
        return route.fulfill({ status: 200, json: { portfolios } });
      }
      if (path === '/api/portfolios' && method === 'POST') {
        const body = route.request().postDataJSON();
        const item = {
          _id: `p_${portfolios.length + 1}`,
          ...body,
          updatedAt: new Date().toISOString(),
        };
        portfolios.push(item);
        return route.fulfill({ status: 201, json: { portfolio: item } });
      }
      if (path.startsWith('/api/portfolios/') && method === 'PATCH') {
        const id = path.split('/').pop();
        const body = route.request().postDataJSON();
        const idx = portfolios.findIndex((p) => p._id === id);
        if (idx === -1) return route.fulfill({ status: 404, json: { error: 'Not found' } });
        portfolios[idx] = { ...portfolios[idx], ...body, updatedAt: new Date().toISOString() };
        return route.fulfill({ status: 200, json: { portfolio: portfolios[idx] } });
      }
      if (path.startsWith('/api/public/') && method === 'GET') {
        const slug = decodeURIComponent(path.replace('/api/public/', ''));
        const found = portfolios.find((p) => p.slug === slug && p.published);
        if (!found) return route.fulfill({ status: 404, json: { error: 'Published portfolio not found.' } });
        return route.fulfill({ status: 200, json: { portfolio: found } });
      }
      if (path === '/api/public/inquiries' && method === 'POST') {
        const body = route.request().postDataJSON();
        const item = {
          _id: `inq_${inquiries.length + 1}`,
          ...body,
          status: 'new',
          createdAt: new Date().toISOString(),
        };
        inquiries.push(item);
        return route.fulfill({ status: 201, json: { message: 'Your project inquiry has been received.', inquiry: item } });
      }
      if (path === '/api/admin/templates') {
        return route.fulfill({ status: 200, json: { templates: [{ key: 'template1', name: 'Forma / Studio', category: 'Editorial', rendererKey: 'forma', status: 'published', sortOrder: 1 }] } });
      }
      if (path === '/api/admin/system-status') {
        return route.fulfill({ status: 200, json: { status: { nodeVersion: 'v22.0.0', emailReady: true, brevoApiConfigured: true, cloudinaryReady: true, razorpayReady: false, renderEnv: false } } });
      }
      if (path === '/api/admin/overview' || path.startsWith('/api/admin/inquiries')) {
        if (!currentUser) return route.fulfill({ status: 401, json: { error: 'Please sign in to continue.' } });
        if (currentUser.role !== 'admin') return route.fulfill({ status: 403, json: { error: 'Admin access is required.' } });
        if (path === '/api/admin/overview') {
          return route.fulfill({
            status: 200,
            json: { overview: { users: 1, verifiedUsers: 1, portfolios: portfolios.length, published: portfolios.filter((p) => p.published).length, paid: 0, inquiries: inquiries.length, billing: { paid: 0, events: 0 } } },
          });
        }
        if (path === '/api/admin/inquiries' && method === 'GET') {
          return route.fulfill({ status: 200, json: { inquiries, total: inquiries.length } });
        }
        if (path.startsWith('/api/admin/inquiries/') && method === 'PATCH') {
          const id = path.split('/').pop();
          const body = route.request().postDataJSON();
          const idx = inquiries.findIndex((i) => i._id === id);
          if (idx >= 0) inquiries[idx] = { ...inquiries[idx], ...body };
          return route.fulfill({ status: 200, json: { inquiry: inquiries[idx] } });
        }
      }

      return route.fulfill({ status: 200, json: {} });
    });

    // 1. Homepage, Hero preview tabs & SEO metadata
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Build Your Professional Resume');
    await expect(page).toHaveTitle(/Resume & Portfolio Website Builder \| Devfolio/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Build your professional resume/i);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/$/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Devfolio/);
    await page.getByRole('tab', { name: 'Resume & PDF' }).click();
    await expect(page.locator('.hero-frame-body .resume-paper')).toBeVisible();
    await page.screenshot({ path: 'test-results/screenshots/home.png' });

    const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(desktopOverflow).toBe(false);
    await expect(page.locator('.menu-toggle')).toBeHidden();

    // 1b. Light/Dark theme toggle works
    await page.getByRole('button', { name: /Theme:/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.getByRole('button', { name: /Theme:/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.getByRole('button', { name: /Theme:/i }).click();

    // 2 & 3. Header & Footer navigation
    await expect(page.locator('footer a[href="https://w3lalit.vercel.app/"]').first()).toBeVisible();
    await page.getByRole('link', { name: 'Templates', exact: true }).first().click();
    await expect(page).toHaveURL(/\/templates/);

    // 4, 5, 6. Templates, Filters, Search & Preview Modal
    await page.getByRole('button', { name: 'Developer' }).click();
    await page.getByPlaceholder('Search role, skill, or name').fill('Full Stack');
    await page.getByRole('button', { name: 'Preview' }).first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.screenshot({ path: 'test-results/screenshots/templates-modal.png' });
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(page.getByRole('dialog')).toBeHidden();

    // 7, 8, 9, 10. Resume Builder
    await page.goto('/create/template1?type=resume');
    await page.getByLabel('Full name').fill('Aarav Sharma');
    await expect(page.locator('.resume-paper h1')).toContainText('Aarav Sharma');
    await page.getByRole('button', { name: 'Index / Systems' }).click();
    await expect(page.locator('.resume-paper')).toHaveClass(/resume-template2/);
    await page.getByLabel('All 16 templates').selectOption('template5');
    await expect(page.locator('.resume-paper')).toHaveClass(/resume-template5/);
    await expect(page.locator('.resume-paper h1')).toContainText('Aarav Sharma');
    await expect(page.getByRole('button', { name: 'Download as PDF' })).toBeVisible();
    await page.screenshot({ path: 'test-results/screenshots/resume-builder.png' });

    // 11, 12, 13, 14, 15. Website Builder, Publish, Public Portfolio & SEO
    await page.getByRole('button', { name: 'Portfolio website' }).click();
    await page.getByLabel('Accent color #2d4a7a').click();
    await page.getByPlaceholder('your-name').fill('aarav-e2e');
    await page.getByRole('button', { name: 'Publish' }).click();
    await expect(page.getByRole('link', { name: /View portfolio/i })).toBeVisible();

    await page.goto('/p/aarav-e2e');
    await expect(page.locator('.website-preview')).toBeVisible();
    await expect(page).toHaveTitle(/Aarav Sharma/i);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/p\/aarav-e2e$/);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', /\/p\/aarav-e2e$/);

    // 16, 17, 18. Custom Website Development page & Inquiry form + SEO
    await page.goto('/custom-website-development');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Need a Website Built Specifically');
    await expect(page).toHaveTitle(/Custom Website Development/i);
    await page.getByRole('button', { name: /Submit Project Inquiry/i }).click();
    await expect(page.getByRole('alert')).toContainText(/full name/i);

    await page.getByPlaceholder('Your name').fill('Rohan Verma');
    await page.getByPlaceholder('you@example.com').fill('rohan@example.com');
    await page.getByPlaceholder(/Describe your business/i).fill('We need a fast business website with custom inquiry forms and admin management.');
    await page.getByRole('button', { name: /Submit Project Inquiry/i }).click();
    await expect(page.getByRole('status')).toContainText(/inquiry has been received/i);
    await page.screenshot({ path: 'test-results/screenshots/custom-website.png' });

    // 19. Admin Inquiries tab & CMS System/Templates tabs
    await page.goto('/admin');
    await page.getByRole('button', { name: 'Inquiries' }).click();
    await expect(page.getByText('Rohan Verma')).toBeVisible();
    await page.getByLabel('Status for Rohan Verma').selectOption('reviewed');
    await expect(page.getByRole('status')).toContainText(/Inquiry updated/i);
    await page.getByRole('button', { name: 'Templates', exact: true }).click();
    await expect(page.getByText('Forma / Studio')).toBeVisible();
    await page.getByRole('button', { name: 'System', exact: true }).click();
    await expect(page.getByText('Email Delivery')).toBeVisible();

    // 20. Logout, Auth flows (Signup -> OTP Verify, Forgot Password, Signin), and Non-Admin restriction
    await page.goto('/dashboard');
    await page.getByRole('button', { name: 'Sign out' }).click();
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/signin/);

    // Signup flow -> redirects to /verify-email
    await page.goto('/signup');
    await page.getByLabel('Your name').fill('Standard User');
    await page.getByLabel('Email address').fill('user@example.com');
    await page.getByLabel('Password').fill('Password123!');
    await page.getByRole('button', { name: /Create account/i }).click();
    await expect(page).toHaveURL(/\/verify-email/);

    // Verify OTP -> signs in as non-admin user -> /dashboard
    await page.getByLabel('Six-digit code').fill('123456');
    await page.getByRole('button', { name: /Verify email/i }).click();
    await expect(page).toHaveURL(/\/dashboard/);

    // Non-admin user accessing /admin -> redirected to /dashboard
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/dashboard/);

    // Forgot password flow -> shows code + new password -> resets -> /signin?reset=success
    await page.goto('/forgot-password');
    await page.getByLabel('Email address').fill('user@example.com');
    await page.getByRole('button', { name: /Send reset code/i }).click();
    await page.getByLabel('Six-digit code').fill('987654');
    await page.getByLabel('New password').fill('NewPassword123!');
    await page.getByRole('button', { name: /Set new password/i }).click();
    await expect(page).toHaveURL(/\/signin\?reset=success/);

    // Mobile responsiveness checks (375px & 320px)
    for (const width of [375, 320]) {
      await page.setViewportSize({ width, height: 812 });
      await page.goto('/');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow).toBe(false);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});

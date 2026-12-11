import { test, expect } from '@playwright/test';

test.describe('Devfolio E2E Production Verification', () => {
  test('Public journeys, templates, resume & website builders, inquiry, admin, auth, and responsive checks', async ({ page }) => {
    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        if (!text.includes('401 (Unauthorized)')) consoleErrors.push(text);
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

      return route.fulfill({ status: 200, json: {} });
    });

    // 1. Homepage & Hero preview tabs (Desktop 1440x900)
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Build Your Professional Resume');
    await page.getByRole('tab', { name: 'Resume & PDF' }).click();
    await expect(page.locator('.hero-frame-body .resume-paper')).toBeVisible();

    // Check desktop horizontal overflow
    const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(desktopOverflow).toBe(false);

    // 2 & 3. Header & Footer navigation
    await expect(page.locator('footer a[href="https://w3lalit.vercel.app/"]').first()).toBeVisible();
    await page.getByRole('link', { name: 'Templates', exact: true }).first().click();
    await expect(page).toHaveURL(/\/templates/);

    // 4, 5, 6. Templates, Filters, Search & Preview Modal
    await page.getByRole('button', { name: 'Developer' }).click();
    await page.getByPlaceholder('Search role, skill, or name').fill('Full Stack');
    const previewBtn = page.getByRole('button', { name: 'Preview' }).first();
    await previewBtn.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(page.getByRole('dialog')).toBeHidden();

    // 7, 8, 9, 10. Resume Builder: creation, section editing, template switching, PDF button
    await page.goto('/create/template1?type=resume');
    await page.getByLabel('Full name').fill('Aarav Sharma');
    await expect(page.locator('.resume-paper h1')).toContainText('Aarav Sharma');
    await page.getByRole('button', { name: 'Index / Systems' }).click();
    await expect(page.locator('.resume-paper')).toHaveClass(/resume-template2/);
    await expect(page.getByRole('button', { name: 'Download as PDF' })).toBeVisible();

    // 11, 12, 13, 14, 15. Website Builder: accent customization, save, publish, public portfolio
    await page.getByRole('button', { name: 'Portfolio website' }).click();
    await page.getByLabel('Accent color #2d4a7a').click();
    await page.getByPlaceholder('your-name').fill('aarav-e2e');
    await page.getByRole('button', { name: 'Publish' }).click();
    await expect(page.getByRole('link', { name: /View portfolio/i })).toBeVisible();

    await page.goto('/p/aarav-e2e');
    await expect(page.locator('.website-preview')).toBeVisible();
    await expect(page).toHaveTitle(/Aarav Sharma/i);

    // 16, 17, 18. Custom Website Development page & Inquiry form
    await page.goto('/custom-website-development');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Need a Website Built Specifically');
    await page.getByRole('button', { name: /Submit Project Inquiry/i }).click();
    await expect(page.getByRole('alert')).toContainText(/full name/i);

    await page.getByPlaceholder('Your name').fill('Rohan Verma');
    await page.getByPlaceholder('you@example.com').fill('rohan@example.com');
    await page.getByPlaceholder(/Describe your business/i).fill('We need a fast business website with custom inquiry forms and admin management.');
    await page.getByRole('button', { name: /Submit Project Inquiry/i }).click();
    await expect(page.getByRole('status')).toContainText(/inquiry has been received/i);

    // 19. Admin Inquiries tab & status update
    await page.goto('/admin');
    await page.getByRole('button', { name: 'Inquiries' }).click();
    await expect(page.getByText('Rohan Verma')).toBeVisible();
    await page.getByLabel('Status for Rohan Verma').selectOption('reviewed');
    await expect(page.getByRole('status')).toContainText(/Inquiry updated/i);

    // 20. Logout & Protected route redirect
    await page.goto('/dashboard');
    await page.getByRole('button', { name: 'Sign out' }).click();
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/signin/);

    // Phase 7: Mobile responsiveness (375px & 320px)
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

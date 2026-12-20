import { test, expect } from '@playwright/test';
import { staticPaths } from '../../src/config/routes';
test.use({ baseURL: 'http://127.0.0.1:4173' });
test('production : HTML réel sans JavaScript, 404 HTTP et brouillons absents', async ({
  request,
  browser,
}) => {
  for (const path of staticPaths) {
    const response = await request.get(`http://127.0.0.1:4173${path}`, {
      headers: { 'Accept-Encoding': 'gzip' },
    });
    expect(response.status(), path).toBe(200);
    expect(response.headers()['content-encoding']).toBe('gzip');
    const html = await response.text();
    expect(html).toContain('<h1>');
    expect(html).toContain('noindex, nofollow');
    expect(html).not.toContain('Exemple fictif, non publié');
    expect(html).not.toContain('demo-member-1');
  }
  for (const path of [
    '/inconnue/profonde',
    '/bureau/exemple-fiche-membre',
    '/resources/02-design',
    '/.env',
    '/api/inconnue',
  ])
    expect((await request.get(`http://127.0.0.1:4173${path}`)).status(), path).toBe(404);
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const path of ['/', '/contact', '/rennes-2028']) {
    await page.goto(`http://127.0.0.1:4173${path}`);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
  }
  await context.close();
});
test('production : hydratation sans erreur et navigation persistante', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  for (const path of ['/', '/bureau', '/actualites', '/rennes-2028', '/contact', '/evenements']) {
    await page.goto(path);
    await expect(page.locator('h1')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.locator('.demo-notice').count()).toBe(0);
  }
  await page.goto('/');
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.locator('header').evaluate((el) => el.setAttribute('data-persistent', 'yes'));
  await page.locator('header').getByRole('link', { name: 'Nos actions', exact: true }).click();
  await expect(page).toHaveURL('/actions');
  await expect(page.locator('header')).toHaveAttribute('data-persistent', 'yes');
  expect(errors).toEqual([]);
});

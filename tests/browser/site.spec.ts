import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { staticPaths } from '../../src/config/routes';
import { navigation } from '../../src/content/navigation';
const dynamic = [
  '/bureau/exemple-fiche-membre',
  '/actions/exemple-lien-intergenerationnel',
  '/actualites/exemple-grandir-par-le-collectif',
  '/evenements/exemple-soiree-decouverte',
];
test.beforeEach(async ({ page }) => {
  await page.route('**/*', (route) =>
    new URL(route.request().url()).origin === 'http://127.0.0.1:5173'
      ? route.continue()
      : route.abort(),
  );
});
test('toutes les routes, les liens internes et les images sont valides', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const links = new Set<string>();
  for (const path of [...staticPaths, ...dynamic, '/inconnue/profonde']) {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
    await expect(page.locator('meta[name="description"]')).not.toHaveAttribute('content', '');
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('href')!)))
      links.add(href.split(/[?#]/)[0] || '/');
    await page.evaluate(async () => {
      for (const image of document.images) image.loading = 'eager';
      await Promise.all(
        Array.from(document.images, (image) => image.decode().catch(() => undefined)),
      );
    });
    expect(
      await page
        .locator('img')
        .evaluateAll((nodes) => nodes.every((n) => (n as HTMLImageElement).naturalWidth > 0)),
      path,
    ).toBe(true);
  }
  for (const href of links)
    expect([...staticPaths, ...dynamic, '/actions/exemple-transition-locale']).toContain(href);
  expect(errors).toEqual([]);
});
for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
  test(`recette géométrique : ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 960 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const path of [
      '/',
      '/bureau',
      '/actions',
      '/actualites',
      '/evenements',
      '/rennes-2028',
      '/rennes-2028/programme',
      '/contact',
      '/nous-rejoindre',
      ...dynamic,
    ]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('h1')).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        path,
      ).toBe(true);
      const geometry = await page.locator('.header-inner').evaluate((el) => {
        const children = Array.from(el.children)
          .filter((e) => e.getClientRects().length)
          .map((e) => e.getBoundingClientRect());
        return (
          children.every((r, i) => i === 0 || r.left >= children[i - 1].right - 1) &&
          children.every((r) => r.right <= innerWidth && r.left >= 0)
        );
      });
      expect(geometry, path).toBe(true);
      if ((width === 390 || width === 1440) && ['/', '/contact', '/rennes-2028'].includes(path))
        await page.screenshot({
          path: `test-results/${path === '/' ? 'accueil' : path.slice(1)}-${width}.png`,
          fullPage: true,
        });
    }
  });
}
test('Priority+ : transfert progressif, clavier, focus, fermeture et destinations', async ({
  page,
}) => {
  await page.goto('/');
  const counts = new Set<number>();
  for (let width = 320; width <= 1440; width += 28) {
    await page.setViewportSize({ width, height: 900 });
    await expect
      .poll(async () => page.locator('.priority-nav>a').count())
      .toBeGreaterThanOrEqual(0);
    await page.evaluate(
      () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))),
    );
    counts.add(await page.locator('.priority-nav>a').count());
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      `${width}px`,
    ).toBe(true);
  }
  expect(counts.size).toBeGreaterThanOrEqual(4);
  expect(counts.has(0)).toBe(true);
  expect(counts.has(4)).toBe(true);
  await page.setViewportSize({ width: 390, height: 844 });
  const button = page.getByRole('button', { name: 'Ouvrir le menu' });
  await button.click();
  const panel = page.getByRole('dialog');
  await expect(panel).toBeVisible();
  for (const item of navigation)
    await expect(panel.getByRole('link', { name: item.label })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).not.toBeVisible();
  await expect(button).toBeFocused();
  await button.click();
  await panel.getByRole('link', { name: 'Nos actions' }).click();
  await expect(page).toHaveURL('/actions');
  await expect(panel).not.toBeVisible();
  await expect(page.locator('main')).toBeFocused();
  await page.setViewportSize({ width: 768, height: 900 });
  await button.click();
  await page.mouse.click(10, 400);
  await expect(panel).not.toBeVisible();
  await expect(button).toBeFocused();
});
test('formulaires : validation native, erreur explicite et saisie conservée', async ({ page }) => {
  for (const path of ['/contact', '/nous-rejoindre']) {
    await page.goto(path);
    const form = page.locator('.inquiry-form');
    await form.getByRole('button', { name: 'Envoyer ma demande' }).click();
    await expect(form.getByLabel('Prénom et nom')).toBeFocused();
    await form.getByLabel('Prénom et nom').fill('Essai Fictif');
    await form.getByLabel('Adresse email').fill('essai@example.test');
    await form.getByLabel('Objet').fill('Demande de test');
    await form.getByLabel('Votre message').fill('Un message de test qui ne doit pas être envoyé.');
    await form.getByRole('checkbox').check();
    await page.waitForTimeout(1600);
    await form.getByRole('button', { name: 'Envoyer ma demande' }).click();
    await expect(form.getByRole('alert')).toContainText('n’a pas été envoyé');
    await expect(form.getByLabel('Adresse email')).toHaveValue('essai@example.test');
    expect(
      await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length })),
    ).toEqual({ local: 0, session: 0 });
  }
});
test('recherche, filtres, agenda et relations entre contenus', async ({ page }) => {
  await page.goto('/actions');
  await page.getByLabel('Statut').selectOption('realisee');
  await expect(page.locator('.action-card')).toHaveCount(1);
  await expect(page.locator('.action-card')).toContainText('ville plus durable');
  await page.getByLabel('Statut').selectOption('all');
  await page.getByLabel('Thématique').selectOption('Solidarité');
  await expect(page.locator('.action-card')).toHaveCount(1);
  await page.locator('.action-card a').click();
  await page
    .locator('.related')
    .getByRole('link', { name: 'Une soirée pour nous rencontrer' })
    .click();
  await expect(page.locator('.registration-empty')).toBeVisible();
  await expect(page.locator('iframe')).toHaveCount(0);
  await page
    .locator('.related')
    .getByRole('link', { name: 'Grandir par le collectif, agir pour Rennes' })
    .click();
  await expect(page.locator('h1')).toContainText('Grandir');
  await page.goto('/actualites');
  await page.getByLabel('Rechercher').fill('introuvable');
  await expect(page.locator('.article-card')).toHaveCount(0);
  await page.getByLabel('Rechercher').fill('collectif');
  await expect(page.locator('.article-card')).toHaveCount(1);
  await page.goto('/evenements');
  const month = await page.locator('.calendar-heading h2').innerText();
  await page.getByRole('button', { name: 'Mois suivant' }).click();
  await expect(page.locator('.calendar-heading h2')).not.toHaveText(month);
});
test('accessibilité WCAG AA et newsletter désactivée', async ({ page }) => {
  for (const path of ['/', '/contact', '/nous-rejoindre', '/rennes-2028', '/actualites']) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(
      result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
      path,
    ).toEqual([]);
  }
  await expect(page.getByRole('button', { name: 'S’inscrire à la newsletter' })).toBeDisabled();
});
test('navigation SPA, ancre, historique et texte agrandi', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Nous découvrir', exact: true }).click();
  await expect(page.locator('#association')).toBeInViewport();
  await page.setViewportSize({ width: 1440, height: 1000 });
  const header = page.locator('header');
  const identity = await header.evaluate((el) => {
    el.setAttribute('data-persistent', 'yes');
    return true;
  });
  expect(identity).toBe(true);
  await header.getByRole('link', { name: 'Nos actions', exact: true }).click();
  await expect(header).toHaveAttribute('data-persistent', 'yes');
  await page.goBack();
  await expect(page.locator('#association')).toBeInViewport();
  await page.setViewportSize({ width: 768, height: 1000 });
  await page.goto('/contact');
  await page.addStyleTag({ content: 'html{font-size:200%}' });
  await page.evaluate(
    () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))),
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('Priority+ réagit à une police agrandie sans redimensionnement', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: 'html{font-size:200%}' });
  await expect.poll(() => page.locator('.priority-nav>a').count()).toBeLessThan(4);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

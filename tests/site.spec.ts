import { expect, test } from '@playwright/test';

test('French home exposes topic navigation and language switch', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Yasser EL Kaouni');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Idées');
  await expect(
    page.getByRole('link', { name: 'Deep Learning' }).first(),
  ).toHaveAttribute('href', '/deep-learning/');
  await expect(page.locator('a[hreflang="en"]')).toHaveAttribute(
    'href',
    '/en/',
  );
});

test('language switch preserves the article', async ({ page }) => {
  await page.goto('/deep-learning/transformer-series-introduction/');
  if (await page.locator('.mobile-nav').isVisible()) {
    await page.getByText('Menu', { exact: true }).click();
  }
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(
    /\/en\/deep-learning\/transformer-series-introduction\/$/,
  );
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Transformer Series: Introduction',
  );
});

test('mobile menu is keyboard accessible', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile');
  await page.goto('/');
  const menu = page.getByText('Menu', { exact: true });
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(
    page.getByRole('navigation', { name: 'Menu' }).last(),
  ).toBeVisible();
});

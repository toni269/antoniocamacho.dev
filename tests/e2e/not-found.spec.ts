import { expect, test } from '@playwright/test';
import { ui } from '../../src/content/ui';

test('an unknown address explains itself and leads back', async ({ page }) => {
  const response = await page.goto('/no-existe');
  expect(response?.status()).toBe(404);
  await expect(page.getByText(ui.notFoundMessage)).toBeVisible();
  await expect(page.getByRole('link', { name: ui.backHome })).toHaveAttribute(
    'href',
    '/',
  );
  await expect(page.getByRole('link', { name: ui.goContact })).toHaveAttribute(
    'href',
    '/#contacto',
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex',
  );
});

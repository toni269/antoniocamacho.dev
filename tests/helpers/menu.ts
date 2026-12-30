import type { Page } from '@playwright/test';

/** Follow a header link on any screen, opening the menu first where there is one. */
export async function followMenu(page: Page, name: string): Promise<void> {
  const button = page.locator('header button');
  if (await button.isVisible()) await button.click();
  await page.locator('header nav').getByRole('link', { name }).click();
}

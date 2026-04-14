import { test, expect } from '@playwright/test';

test('project filter hides non-matching cards when SQL is selected', async ({ page }) => {
  await page.goto('/projects');
  await expect(page.getByRole('button', { name: 'All' })).toBeVisible();

  await page.getByRole('button', { name: 'SQL' }).click();

  // Yelp SQL card should remain visible
  await expect(page.getByRole('link', { name: /Yelp SQL/ })).toBeVisible();

  // Waze (ML/Python) should be hidden
  await expect(page.getByRole('link', { name: /Waze/ })).toBeHidden();

  // URL should reflect the filter
  await expect(page).toHaveURL(/\?tag=SQL$/);

  // Clicking All restores
  await page.getByRole('button', { name: 'All' }).click();
  await expect(page.getByRole('link', { name: /Waze/ })).toBeVisible();
});

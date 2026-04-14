import { test, expect } from '@playwright/test';

test('home page loads with hero and featured project', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Wilber Perla/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('dashboards');
  await expect(page.getByRole('heading', { name: 'The one to read first' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible();
});

test('about page renders bio and experience timeline', async ({ page }) => {
  await page.goto('/about');
  await expect(page.getByRole('heading', { name: /Hi, I'm Wilber/i })).toBeVisible();
  await expect(page.getByText('Ingenico', { exact: true })).toBeVisible();
  await expect(page.getByText('Arida Asesores', { exact: true })).toBeVisible();
});

test('project detail pages render for all 7 projects', async ({ page }) => {
  const slugs = [
    '120-years-olympic-history',
    'nyc-airbnb',
    'car-mileage-mlr',
    'economic-analysis-fred',
    'waze-churn',
    'yelp-sql',
    'tableau-repository',
  ];
  for (const slug of slugs) {
    const resp = await page.goto(`/projects/${slug}`);
    expect(resp?.status(), `slug ${slug}`).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
});

test('404 page responds and is styled', async ({ page }) => {
  const resp = await page.goto('/nope');
  expect(resp?.status()).toBe(404);
  await expect(page.getByText('Lost in the data')).toBeVisible();
});

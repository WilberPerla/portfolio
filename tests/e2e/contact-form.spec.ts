import { test, expect } from '@playwright/test';

test('contact form validates required fields', async ({ page }) => {
  await page.goto('/#contact');
  const submit = page.getByRole('button', { name: /Send message/ });
  await submit.click();
  // Browser native validation should keep us on the page
  await expect(page.locator('#cf-name')).toBeFocused();
});

test('contact form submission shows inline success state', async ({ page }) => {
  // Netlify forms are not active in preview; intercept the POST and return 200.
  await page.route('/', async (route, req) => {
    if (req.method() === 'POST') {
      return route.fulfill({ status: 200, body: 'ok' });
    }
    return route.fallback();
  });

  await page.goto('/#contact');
  await page.locator('#cf-name').fill('Test User');
  await page.locator('#cf-email').fill('test@example.com');
  await page.locator('#cf-message').fill('Hi, this is a smoke test.');
  await page.getByRole('button', { name: /Send message/ }).click();

  await expect(page.getByText('Message received.')).toBeVisible();
});

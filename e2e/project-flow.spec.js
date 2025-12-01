import { test, expect } from '@playwright/test';

const shouldRun = process.env.RUN_E2E === 'true';

test('student can register, create a project, and view it publicly', async ({ page }) => {
  test.skip(!shouldRun, 'Set RUN_E2E=true to run the full end-to-end flow');

  const email = `e2e+${Date.now()}@campus.test`;
  const projectTitle = `E2E Project ${Date.now()}`;

  await page.goto('/register');
  await page.getByLabel(/Full name/i).fill('E2E Student');
  await page.getByLabel(/University/i).fill('Playwright University');
  await page.getByLabel(/Email address/i).fill(email);
  await page.getByLabel(/Password/i).fill('Password123!');
  await page.getByRole('button', { name: /Create account/i }).click();
  await expect(page.getByRole('heading', { name: /My projects/i })).toBeVisible();

  await page.getByRole('link', { name: /Create project/i }).click();
  await page.getByLabel(/Title/i).fill(projectTitle);
  await page.getByLabel(/Summary/i).fill('Automation summary');
  await page.getByLabel(/Description/i).fill('Detailed automation description.');
  await page.getByLabel(/Tags/i).fill('automation,testing');
  await page.getByLabel(/Tech stack/i).fill('Playwright,React,Node');
  await page.getByRole('button', { name: /Publish project/i }).click();
  await expect(page.getByRole('heading', { name: /My projects/i })).toBeVisible();

  await page.goto('/explore');
  await page.getByPlaceholder(/Search projects/i).fill(projectTitle);
  await page.getByRole('button', { name: /Apply filters/i }).click();
  const projectCard = page.locator('article').filter({ hasText: projectTitle }).first();
  await expect(projectCard).toBeVisible();
  await projectCard.getByRole('link', { name: /View project/i }).click();

  await expect(page.getByRole('heading', { name: projectTitle })).toBeVisible();
  await expect(page.getByText('Automation summary')).toBeVisible();
});



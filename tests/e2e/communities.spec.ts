import { test, expect } from '@playwright/test';

test.describe('communities page', () => {
  test('leads with the datacentre argument as its h1', async ({ page }) => {
    await page.goto('/communities/');
    await expect(page.locator('h1')).toHaveText('The datacentre is yours.');
  });

  test('introduces the costs as estimates and marks figures as approximate', async ({ page }) => {
    await page.goto('/communities/');
    const section = page.locator('section', { has: page.locator('#cost-heading') });
    await expect(section).toContainText('estimated');
    const costs = section.locator('[data-cost] dd');
    expect(await costs.count()).toBeGreaterThan(0);
    for (const cost of await costs.all()) await expect(cost).toHaveText(/^(Free|~)/);
  });

  test('is honest that the node kit is planned and offers a conversation', async ({ page }) => {
    await page.goto('/communities/');
    await expect(page.locator('[data-state="planned"]').first()).toBeVisible();
    await expect(page.getByRole('link', { name: /talk to us/i }).first()).toBeVisible();
  });

  test('says precedents are not affiliated', async ({ page }) => {
    await page.goto('/communities/');
    await expect(page.locator('main')).toContainText('not affiliated');
  });
});

test.describe('communities honesty', () => {
  test('makes no operator-blind security claim', async ({ page }) => {
    await page.goto('/communities/');
    await expect(page.locator('main')).not.toContainText('cannot read it');
  });

  test('says the level in rules about where data is processed is declared, not proven', async ({
    page,
  }) => {
    await page.goto('/communities/');
    const tiers = page.locator('section', { has: page.locator('#tiers-heading') });
    await expect(tiers.locator('[data-state="preview"]')).toHaveCount(1);
    await expect(tiers).toContainText('nothing proves it yet');
  });
});

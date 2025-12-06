import { test, expect } from './fixtures';

const basePath = '/';

test.describe('Dashboard smoke', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('runs synthetic check and shows status log', async ({ homePage }) => {
    await homePage.runSyntheticCheck();

    await expect(homePage.statusPill).toBeVisible();
    await expect(homePage.log.first()).toBeVisible();
  });

  test('creates a custom widget and updates preview', async ({ homePage }) => {
    await homePage.addWidget('Latency SLO', '99.95', 'warn');

    await expect(homePage.preview).toContainText('Latency SLO');
    await expect(homePage.preview).toContainText('warn');
  });
});

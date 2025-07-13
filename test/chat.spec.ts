import { test, expect } from '@playwright/test';

test('Chatfunktion Test Schritt für Schritt', async ({ page }) => {
  await page.goto('http://localhost:5173');
});

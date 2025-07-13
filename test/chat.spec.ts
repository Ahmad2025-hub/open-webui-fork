import { test, expect } from '@playwright/test';

test('Chatfunktion Test Schritt für Schritt', async ({ page }) => {
  await page.goto('http://localhost:5173');
  
  await page.fill('input[type="email"]', 'mamo@gmail.com');
  await page.fill('input[type="password"]', 'test@Ad');
  await page.click('button[type="submit"]');

  const input = page.locator('.ProseMirror');
  await input.waitFor({ state: 'visible', timeout: 15000 });


});

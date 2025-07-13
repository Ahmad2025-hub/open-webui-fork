import { test, expect } from '@playwright/test';

test('Chatfunktion Test Schritt für Schritt', async ({ page }) => {
  await page.goto('http://localhost:5173');
  
  await page.fill('input[type="email"]', 'mamo@gmail.com');
  await page.fill('input[type="password"]', 'test@Ad');
  await page.click('button[type="submit"]');

  const input = page.locator('.ProseMirror');
  await input.waitFor({ state: 'visible', timeout: 15000 });

  await input.click();
  await page.keyboard.type('Hallo, kannst du mir kurz antworten?', { delay: 20 });

  const sendButton = page.locator('#send-message-button');
  await expect(sendButton).toBeEnabled({ timeout: 10000 });
  await sendButton.click();

    const antwortContainer = page.locator('#response-content-container');
  const letzteAntwort = antwortContainer.last();

  await expect(async () => {
    const text = await letzteAntwort.textContent();
    const trimmed = text?.trim() ?? '';
    if (trimmed.length > 10) {
      console.log('\n--- Antwort erhalten ---');
      console.log(trimmed);
      console.log('------------------------\n');
    }
    expect(trimmed.length).toBeGreaterThan(10);
  }).toPass({ timeout: 30000 });

    await input.click();
  await page.keyboard.type('Schreibe einen Wort', { delay: 20 });

  const sendButton2 = page.locator('#send-message-button');
  await expect(sendButton2).toBeEnabled({ timeout: 10000 });
  await sendButton2.click();

  const letzteAntwort2 = page.locator('#response-content-container p').last();

  await expect(async () => {
    const text = await letzteAntwort2.textContent();
    const trimmed = text?.trim() ?? '';
    if (trimmed.length > 10) {
      console.log('\n--- Antwort 2 erhalten ---');
      console.log(trimmed);
      console.log('--------------------------\n');
    }
    expect(trimmed.length).toBeGreaterThan(10);
  }).toPass({ timeout: 30000 });



});
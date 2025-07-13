import { test, expect, Page } from '@playwright/test';

test('Chatfunktion Test Schritt für Schritt', async ({ page }: { page: Page }) => {
  // 1. Seite aufrufen
  await page.goto('http://localhost:5173');

  // 2. Login
  await page.fill('input[type="email"]', 'mamo@gmail.com');
  await page.fill('input[type="password"]', 'test@Ad');
  await page.click('button[type="submit"]');

  // 3. Warte auf Eingabefeld
  const input = page.locator('.ProseMirror');
  await input.waitFor({ state: 'visible', timeout: 15000 });

  // 4. Erste Nachricht eingeben und senden
  await input.click();
  await page.keyboard.type('Hallo, kannst du mir kurz antworten?', { delay: 20 });

  const sendButton = page.locator('#send-message-button');
  await expect(sendButton).toBeEnabled({ timeout: 10000 });
  await sendButton.click();

  // 5. Warte auf Antworttext (letztes Element im Container)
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

  // 6. Zweite Nachricht senden
  await input.click();
  await page.keyboard.type('Schreibe einen Wort', { delay: 20 });

  const sendButton2 = page.locator('#send-message-button');
  await expect(sendButton2).toBeEnabled({ timeout: 10000 });
  await sendButton2.click();

  // 7. Warte auf zweite Antwort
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

  // 8. Screenshot am Ende
  await page.screenshot({ path: 'chatverlauf-nachrichten.png', fullPage: true });
});

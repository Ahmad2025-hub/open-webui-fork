import { test, expect } from '@playwright/test';

test('Basischatfunktion: Mehrere Nachrichten und Antworten im Verlauf', async ({ page }) => {
  // 1. Gehe zur Login-Seite
  await page.goto('http://alpha2.schmiednet.de/');

  // 2. Login ausführen
  await page.fill('input[type="email"]', 'mctester@schmiednet.de');
  await page.fill('input[type="password"]', 'test');
  await page.click('button[type="submit"]');

  // 3. Warten, bis Chatfeld nach Login erscheint
  const input = page.locator('.ProseMirror'); // tiptap Feld
  await input.waitFor({ state: 'visible', timeout: 15000 });

  const sendButton = page.locator('#send-message-button');
  const responseContainer = page.locator('#response-content-container');

  // 4. Erste Nachricht senden
  await input.click();
  await page.keyboard.type('Hallo antworte irgendwas schnell', { delay: 20 });
  await sendButton.click();
  await expect(async () => {
  const text = await responseContainer.textContent();
  expect(text?.trim().length).toBeGreaterThan(10);
  }).toPass({ timeout: 30000 });

  //await page.waitForTimeout(15000);

  // 5. Zweite Nachricht senden
  await input.click();
  await page.keyboard.type('Was macht ein rechtlicher Betreuer?', { delay: 20 });
  await sendButton.waitFor({ state: 'visible', timeout: 10000 });
  await expect(sendButton).toBeEnabled({ timeout: 10000 });
  await expect(async () => {
  const text = await responseContainer.textContent();
  expect(text?.trim().length).toBeGreaterThan(20);
  }).toPass({ timeout: 30000 });

  // 6. Antworten prüfen
  const antworten = await responseContainer.locator('p').allTextContents();
  expect(antworten.length).toBeGreaterThanOrEqual(2);

  // 7. Rechtlichen Hinweis prüfen
  /*await expect(responseContainer).toContainText(
    'Die Antwort wurde automatisch erstellt und stellt keine rechtsverbindliche Beratung dar'
  );*/
});

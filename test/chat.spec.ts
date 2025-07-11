import { test, expect } from '@playwright/test';

test('Basischatfunktion: Mehrere Nachrichten und Antworten im Verlauf', async ({ page }) => {
  // 1. Gehe zur Login-Seite
  await page.goto('http://alpha2.schmiednet.de/');

  // 2. Login ausführen
  await page.fill('input[type="email"]', 'mctester@schmiednet.de');
  await page.fill('input[type="password"]', 'test');
  await page.click('button[type="submit"]');

  // 3. Warten, bis Chatfeld nach Login erscheint
  const input = page.locator('.ProseMirror');
  await input.waitFor({ state: 'visible', timeout: 15000 });

  const antwortContainer = page.locator('#response-content-container');
  const letzteAntwort = antwortContainer.last();

  // 4. Erste Nachricht senden
  const sendButton1 = page.locator('#send-message-button');
  await input.click();
  await page.keyboard.type('Hallo antworte irgendwas schnell', { delay: 20 });
  await sendButton1.click();

  // 5. Warte auf vollständige erste Antwort
  await expect(async () => {
    const text = await letzteAntwort.textContent();
    const trimmed = text?.trim() ?? '';
    if (trimmed.length > 10) {
      console.log('\n--- Antwort 1 erhalten ---');
      console.log(trimmed);
      console.log('--------------------------\n');
    }
    expect(trimmed.length).toBeGreaterThan(10);
  }).toPass({ timeout: 30000 });

  // 6. Zweite Nachricht senden
  await input.click();
  await page.keyboard.type('Was macht ein rechtlicher Betreuer?', { delay: 20 });

  // NEU: Hole den Button erneut, falls er durch Re-Renders neu erstellt wurde
  const sendButton2 = page.locator('#send-message-button');
  await expect(sendButton2).toBeEnabled({ timeout: 10000 });
  await sendButton2.click();

  // 7. Warte auf vollständige zweite Antwort
  await expect(async () => {
    const text = await letzteAntwort.textContent();
    const trimmed = text?.trim() ?? '';
    if (trimmed.length > 30) {
      console.log('\n--- Antwort 2 erhalten ---');
      console.log(trimmed);
      console.log('--------------------------\n');
    }
    expect(trimmed.length).toBeGreaterThan(30);
  }).toPass({ timeout: 30000 });

  // 8. Chatverlauf prüfen
  const antworten = await antwortContainer.locator('p').allTextContents();
  expect(antworten.length).toBeGreaterThanOrEqual(2);
});

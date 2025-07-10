import { test, expect } from '@playwright/test';

test('Basischatfunktion: Mehrere Nachrichten und Antworten im Verlauf', async ({ page }) => {
  // 1. Gehe zur Login-Seite
  await page.goto('http://alpha2.schmiednet.de/');

  // 2. Login ausführen
  await page.fill('input[type="email"]', 'mctester@schmiednet.de');
  await page.fill('input[type="password"]', 'test');
  await page.click('button[type="submit"]');

  // 3. Warten, bis Chatfeld nach Login erscheint
  const input = page.locator('.ProseMirror'); // tiptap Eingabefeld
  await input.waitFor({ state: 'visible', timeout: 15000 });

  const sendButton = page.locator('#send-message-button');
  const antwortContainer = page.locator('#response-content-container');

  // 4. Erste Nachricht senden
  await input.click();
  await page.keyboard.type('Hallo antworte irgendwas schnell', { delay: 20 });
  await sendButton.click();

  // 5. Warte auf vollständige erste Antwort
  await expect(async () => {
    const antworten = await antwortContainer.locator('p').allTextContents();
    const letzte = antworten[antworten.length - 1]?.trim() ?? '';
    if (letzte.length > 30) {
      console.log('\n--- Antwort 1 erhalten ---');
      console.log(letzte);
      console.log('--------------------------\n');
    }
    expect(letzte.length).toBeGreaterThan(30);
  }).toPass({ timeout: 30000 });

  // 6. Zweite Nachricht senden
  const vorherigeAntworten = await antwortContainer.locator('p').allTextContents();
  await input.click();
  await page.keyboard.type('Was macht ein rechtlicher Betreuer?', { delay: 20 });
  await expect(sendButton).toBeEnabled({ timeout: 10000 });
  await sendButton.click();

  // 7. Warte auf vollständige zweite Antwort
  await expect(async () => {
    const aktuelleAntworten = await antwortContainer.locator('p').allTextContents();
    const neueAntworten = aktuelleAntworten.slice(vorherigeAntworten.length).join('\n').trim();
    if (neueAntworten.length > 30) {
      console.log('\n--- Antwort 2 erhalten ---');
      console.log(neueAntworten);
      console.log('--------------------------\n');
    }
    expect(neueAntworten.length).toBeGreaterThan(30);
  }).toPass({ timeout: 30000 });

  // 8. Chatverlauf prüfen
  const antworten = await antwortContainer.locator('p').allTextContents();
  expect(antworten.length).toBeGreaterThanOrEqual(2);
});

import { test, expect } from '@playwright/test';

test('Basischatfunktion: Mehrere Nachrichten und Antworten im Verlauf', async ({ page }) => {
  await page.goto('http://alpha2.schmiednet.de/');

  // Login
  await page.fill('input[type="email"]', 'mctester@schmiednet.de');
  await page.fill('input[type="password"]', 'test');
  await page.click('button[type="submit"]');

  const input = page.locator('.ProseMirror');
  await input.waitFor({ state: 'visible', timeout: 15000 });

  const antwortContainer = page.locator('#response-content-container');
  const sendButton = page.locator('#send-message-button');

  // === Nachricht 1 ===
  const antwortenVorher = await antwortContainer.count();

  await input.click();
  await page.keyboard.type('Hallo, bitte antworte irgendwas.', { delay: 20 });
  await sendButton.click();

  // Warte auf neue Antwort
  await expect(async () => {
    const aktuelleAntworten = await antwortContainer.count();
    expect(aktuelleAntworten).toBeGreaterThan(antwortenVorher);

    const neueAntwort = await antwortContainer.nth(aktuelleAntworten - 1).textContent();
    const trimmed = neueAntwort?.trim() ?? '';

    if (trimmed.length > 10) {
      console.log('\n--- Antwort 1 erhalten ---');
      console.log(trimmed);
      console.log('--------------------------\n');
    }

    expect(trimmed.length).toBeGreaterThan(10);
  }).toPass({ timeout: 30000 });

  // === Nachricht 2 ===
  const antwortenVorher2 = await antwortContainer.count();

  await input.click();
  await page.keyboard.type('Was macht ein rechtlicher Betreuer?', { delay: 20 });
  await page.waitForSelector('#send-message-button', { state: 'visible', timeout: 10000 });

  const sendButton2 = page.locator('#send-message-button');
  await expect(sendButton2).toBeEnabled({ timeout: 10000 });
  await sendButton2.click();

  await expect(async () => {
    const aktuelleAntworten = await antwortContainer.count();
    expect(aktuelleAntworten).toBeGreaterThan(antwortenVorher2);

    const neueAntwort = await antwortContainer.nth(aktuelleAntworten - 1).textContent();
    const trimmed = neueAntwort?.trim() ?? '';

    if (trimmed.length > 20) {
      console.log('\n--- Antwort 2 erhalten ---');
      console.log(trimmed);
      console.log('--------------------------\n');
    }

    expect(trimmed.length).toBeGreaterThan(20);
  }).toPass({ timeout: 45000 });

  // === Verlauf prüfen ===
  const absätze = await antwortContainer.locator('p').allTextContents();
  expect(absätze.length).toBeGreaterThanOrEqual(2);
});

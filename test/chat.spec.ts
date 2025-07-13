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
  await page.keyboard.type('Wo liegt Leipzig?.', { delay: 20 });

  const sendButton = page.locator('#send-message-button');
  await expect(sendButton).toBeEnabled({ timeout: 10000 });
  await sendButton.click();

  // 5. Warte, bis mindestens 1 Antwort kommt
  await expect(async () => {
    const antworten = await page.locator('#response-content-container p');
    const count = await antworten.count();
    const text1 = await antworten.nth(0).textContent();
    const trimmed1 = text1?.trim() ?? '';
    if (trimmed1.length > 10) {
      console.log('\n--- Antwort 1 erhalten ---');
      console.log(trimmed1);
      console.log('--------------------------\n');
    }
    expect(count).toBeGreaterThanOrEqual(1);
    expect(trimmed1.length).toBeGreaterThan(10);
  }).toPass({ timeout: 30000 });

  // 6. Zweite Nachricht senden
  await input.click();
  await page.keyboard.type('Mein Name ist Ahmad und deine Name?', { delay: 20 });
  await sendButton.click();

   // 7. Warte auf zweite vollständige Antwort
  await expect(async () => {
    const antworten = page.locator('#response-content-container p');
    const count = await antworten.count();
    
    if (count < 2) {
      throw new Error('Noch nicht 2 Antworten vorhanden');
    }

    const zweiteAntwort = await antworten.nth(1).textContent();
    const trimmed2 = zweiteAntwort?.trim() ?? '';

    if (trimmed2.length <= 10) {
      throw new Error('Zweite Antwort ist zu kurz');
    }

    console.log('\n--- Antwort 2 erhalten ---');
    console.log(trimmed2);
    console.log('--------------------------\n');
  }).toPass({ timeout: 90000 }); // ⏱ Zeit verdoppelt

});

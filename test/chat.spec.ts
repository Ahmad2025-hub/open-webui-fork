import { test, expect, Page, Locator } from '@playwright/test';

test('Chatfunktion Test Schritt für Schritt', async ({ page }: { page: Page }) => {
  test.setTimeout(180000); // Gesamter Test: max. 3 Minuten

  // 1. Seite öffnen
  await page.goto('http://localhost:5173');

  // 2. Login
  await page.fill('input[type="email"]', 'mamo@gmail.com');
  await page.fill('input[type="password"]', 'test@Ad');
  await page.click('button[type="submit"]');

  // 3. Editor sichtbar abwarten
  const inputField = page.locator('.ProseMirror');
  await inputField.waitFor({ state: 'visible', timeout: 15000 });

  // 4. Erste Nachricht senden
  await inputField.click();
  await page.keyboard.type('Wo liegt Leipzig?.', { delay: 20 });

  const sendButton = page.locator('#send-message-button');
  await expect(sendButton).toBeEnabled({ timeout: 10000 });
  await sendButton.click();

  // 5. Erste Antwort prüfen
  const responses = page.locator('#response-content-container p');
  await expect(async () => {
    const count = await responses.count();
    const firstText = await responses.nth(0).textContent();
    const trimmedFirst = firstText?.trim() ?? '';
    console.log('\n--- Antwort 1 erhalten ---');
    console.log(trimmedFirst);
    console.log('--------------------------\n');
    expect(count).toBeGreaterThanOrEqual(1);
    expect(trimmedFirst.length).toBeGreaterThan(10);
  }).toPass({ timeout: 90000 });

  // 6. Zweite Nachricht senden
  const responseCountBefore = await responses.count();
  await inputField.click();
  await page.keyboard.type('Mein Name ist Ahmad und deine Name?', { delay: 20 });
  await expect(sendButton).toBeEnabled({ timeout: 10000 });
  await sendButton.click();
  console.log('Zweite Nachricht gesendet');

  // 7. Auf neue Antwort warten (neues p-Element)
  await expect(async () => {
    const updatedResponses = page.locator('#response-content-container p');
    let newResponse = '';
    let found = false;
    const start = Date.now();

    while (Date.now() - start < 120000) { // max. 2 Minuten
      const count = await updatedResponses.count();
      if (count > responseCountBefore) {
        newResponse = (await updatedResponses.nth(count - 1).textContent())?.trim() ?? '';
        if (newResponse.length > 10) {
          found = true;
          break;
        }
      }
      await page.waitForTimeout(500);
    }

    if (!found) {
      await page.screenshot({ path: 'response-missing.png', fullPage: true });
      throw new Error('Neue Antwort kam nicht oder war zu kurz');
    }

    console.log('\n--- Neue Antwort erhalten ---');
    console.log(newResponse);
    console.log('-----------------------------\n');
  }).toPass({ timeout: 140000 });
});

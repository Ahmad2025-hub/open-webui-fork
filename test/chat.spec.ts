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
  const input = page.locator('.ProseMirror');
  await input.waitFor({ state: 'visible', timeout: 15000 });

  // 4. Erste Nachricht senden
  await input.click();
  await page.keyboard.type('Wo liegt Leipzig?.', { delay: 20 });

  const sendButton = page.locator('#send-message-button');
  await expect(sendButton).toBeEnabled({ timeout: 10000 });
  await sendButton.click();

  // 5. Erste Antwort prüfen
  const antworten = page.locator('#response-content-container p');
  await expect(async () => {
    const count = await antworten.count();
    const text1 = await antworten.nth(0).textContent();
    const trimmed1 = text1?.trim() ?? '';
    console.log('\n--- Antwort 1 erhalten ---');
    console.log(trimmed1);
    console.log('--------------------------\n');
    expect(count).toBeGreaterThanOrEqual(1);
    expect(trimmed1.length).toBeGreaterThan(10);
  }).toPass({ timeout: 90000 });

  // 6. Zweite Nachricht senden
  const antwortenVorher = await antworten.count();
  await input.click();
  await page.keyboard.type('Mein Name ist Ahmad und deine Name?', { delay: 20 });
  await expect(sendButton).toBeEnabled({ timeout: 10000 });
  await sendButton.click();
  console.log('Zweite Nachricht gesendet');

  // 7. Auf neue Antwort warten (neues p-Element)
  await expect(async () => {
    const antwortenNeu = page.locator('#response-content-container p');
    let neueAntwort = '';
    let gefunden = false;
    const start = Date.now();

    while (Date.now() - start < 120000) { // max. 2 Minuten
      const count = await antwortenNeu.count();
      if (count > antwortenVorher) {
        neueAntwort = (await antwortenNeu.nth(count - 1).textContent())?.trim() ?? '';
        if (neueAntwort.length > 10) {
          gefunden = true;
          break;
        }
      }
      await page.waitForTimeout(500);
    }

    if (!gefunden) {
      await page.screenshot({ path: 'antwort-fehlt.png', fullPage: true });
      throw new Error('Neue Antwort kam nicht oder war zu kurz');
    }

    console.log('\n--- Neue Antwort erhalten ---');
    console.log(neueAntwort);
    console.log('-----------------------------\n');
  }).toPass({ timeout: 140000 });
});

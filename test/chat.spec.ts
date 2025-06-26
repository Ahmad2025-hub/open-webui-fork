import { test, expect } from '@playwright/test';

test('Basischatfunktion: Mehrere Nachrichten und Antworten im Verlauf', async ({ page }) => {
  
  await page.goto('http://localhost:5173/');

  const input = page.locator('#chat-input');
  const sendButton = page.locator('#send-message-button');
  const responseContainer = page.locator('#response-content-container');

  await input.click();
  await input.type('Was ist rechtliche Betreuung?');
  await sendButton.click();
  await expect(responseContainer).toContainText(/rechtliche Betreuung/i);

  await input.click();
  await input.type('Was macht ein rechtlicher Betreuer?');
  await sendButton.click();
  await expect(responseContainer).toContainText(/rechtlicher Betreuer/i);

  const antworten = await responseContainer.locator('p').allTextContents();
  expect(antworten.length).toBeGreaterThanOrEqual(2);

  await expect(responseContainer).toContainText(
    'Die Antwort wurde automatisch erstellt und stellt keine rechtsverbindliche Beratung dar'
  );
});
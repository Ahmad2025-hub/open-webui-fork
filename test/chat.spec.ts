//Dieses Code dient als Beispiel Code aber es kann erweitert werden das noch mit dem Masters besprochen 

import { test, expect } from '@playwright/test';

test('Chat-Nachricht kann eingegeben und abgeschickt werden', async ({ page }) => {
  await page.goto('http://Das wird mit dem Masters erstmal besprochen/');

  const input = page.locator('#chat-input');
  await input.click();
  await input.fill('Hallo');
  await page.click('#send-message-button');
  const antwort = page.locator('.chat-assistant').last();
  await expect(antwort).toContainText(/Hallo|Wie kann ich helfen|Willkommen/i);
});
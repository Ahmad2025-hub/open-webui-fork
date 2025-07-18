import { test, expect, Page } from '@playwright/test';

test('Chat function step-by-step test', async ({ page }: { page: Page }) => {
  test.setTimeout(180000); // Total test duration: max. 3 minutes

  // 1. Open the app
  const serverUrl = process.env.SERVER_IP || 'http://localhost:5173';
  await page.goto(serverUrl);

  // 2. Perform login
  await page.fill('input[type="email"]', 'OPENWEBUI_USER');
  await page.fill('input[type="password"]', 'OPENWEBUI_PASSWORD');
  await page.click('button[type="submit"]');

  // 3. Wait for the chat input field to become visible
  const inputField = page.locator('.ProseMirror');
  await inputField.waitFor({ state: 'visible', timeout: 15000 });

  // 4. Send first message
  await inputField.click();
  await page.keyboard.type('Wo liegt Leipzig?.', { delay: 20 });

  const sendButton = page.locator('#send-message-button');
  await expect(sendButton).toBeEnabled({ timeout: 10000 });
  await sendButton.click();

  // 5. Wait for and verify first complete response
  const responses = page.locator('#response-content-container p');
  let firstFinalResponse = '';
  await expect(async () => {
    const count = await responses.count();
    const firstText = await responses.nth(0).textContent();
    const trimmedFirst = firstText?.trim() ?? '';
    if (trimmedFirst.length > 10) {
      firstFinalResponse = trimmedFirst;
      expect(count).toBeGreaterThanOrEqual(1);
      expect(trimmedFirst.length).toBeGreaterThan(10);
    } else {
      throw new Error('Response too short');
    }
  }).toPass({ timeout: 90000 });

  console.log('\n--- First full response received ---');
  console.log(firstFinalResponse);
  console.log('------------------------------------\n');

  // 6. Send second message
  const responseCountBefore = await responses.count();
  await inputField.click();
  await page.keyboard.type('Mein Name ist Ahmad und deine Name?', { delay: 20 });
  await expect(sendButton).toBeEnabled({ timeout: 10000 });
  await sendButton.click();
  console.log('Second message sent');

  // 7. Wait for stable new response (text must stop changing)
  let finalNewResponse = '';
  await expect(async () => {
    const updatedResponses = page.locator('#response-content-container p');
    const start = Date.now();
    let lastText = '';
    let stableCounter = 0;

    while (Date.now() - start < 120000) {
      const count = await updatedResponses.count();
      if (count > responseCountBefore) {
        const currentText = await updatedResponses.nth(count - 1).textContent();
        const trimmed = currentText?.trim() ?? '';

        if (trimmed.length > 10) {
          if (trimmed === lastText) {
            stableCounter++;
          } else {
            lastText = trimmed;
            stableCounter = 0;
          }

          if (stableCounter >= 3) {
            finalNewResponse = trimmed;
            return;
          }
        }
      }

      await page.waitForTimeout(500);
    }

    throw new Error('New response did not stabilize or was too short');
  }).toPass({ timeout: 140000 });

  console.log('\n--- New full response received ---');
  console.log(finalNewResponse);
  console.log('-----------------------------------\n');
});

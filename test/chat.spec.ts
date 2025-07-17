import { test, expect, Page, Locator } from '@playwright/test';

test('Chat function step-by-step test', async ({ page }: { page: Page }) => {
  test.setTimeout(180000); // Total test duration: max. 3 minutes

  // 1. Open the app
  await page.goto('http://localhost:5173');

  // 2. Perform login
  await page.fill('input[type="email"]', 'mamo@gmail.com');
  await page.fill('input[type="password"]', 'test@Ad');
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

  // 5. Check first response
  const responses = page.locator('#response-content-container p');
  await expect(async () => {
    const count = await responses.count();
    const firstText = await responses.nth(0).textContent();
    const trimmedFirst = firstText?.trim() ?? '';
    console.log('\n--- First response received ---');
    console.log(trimmedFirst);
    console.log('-------------------------------\n');
    expect(count).toBeGreaterThanOrEqual(1);
    expect(trimmedFirst.length).toBeGreaterThan(10);
  }).toPass({ timeout: 90000 });

  // 6. Send second message
  const responseCountBefore = await responses.count();
  await inputField.click();
  await page.keyboard.type('Mein Name ist Ahmad und deine Name?', { delay: 20 });
  await expect(sendButton).toBeEnabled({ timeout: 10000 });
  await sendButton.click();
  console.log('Second message sent');

  // 7. Wait for stable new response (final, complete version)
  await expect(async () => {
    const updatedResponses = page.locator('#response-content-container p');
    let lastText = '';
    let stableCount = 0;
    let finalResponse = '';
    const start = Date.now();

    while (Date.now() - start < 120000) { // max. 2 minutes
      const count = await updatedResponses.count();
      if (count > responseCountBefore) {
        const currentText = (await updatedResponses.nth(count - 1).textContent())?.trim() ?? '';
        if (currentText.length > 10) {
          if (currentText === lastText) {
            stableCount++;
          } else {
            lastText = currentText;
            stableCount = 0;
          }

          if (stableCount >= 3) {
            finalResponse = currentText;
            break;
          }
        }
      }
      await page.waitForTimeout(500);
    }

    if (finalResponse.length <= 10) {
      await page.screenshot({ path: 'response-missing.png', fullPage: true });
      throw new Error('New response did not appear or was too short or unstable');
    }

    console.log('\n--- New response received ---');
    console.log(finalResponse);
    console.log('-----------------------------\n');
  }).toPass({ timeout: 140000 });
});

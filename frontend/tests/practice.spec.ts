import { test, expect } from '@playwright/test';

test('Practice Mode Flow', async ({ page }) => {
  // 1. Navigate to Home
  await page.goto('/');
  await expect(page.getByText('Master the Table')).toBeVisible();

  // 2. Go to Practice Setup
  await page.getByRole('link', { name: 'Single Player Practice' }).click();
  await expect(page.getByText('Practice Setup')).toBeVisible();

  // 3. Configure and Start
  // Default is 6 decks, 3:2 payout. Let's just click Start.
  await page.getByRole('button', { name: 'Start Session' }).click();

  // 4. Verify Table Loads
  await expect(page.getByText('Dealer must stand on 17')).toBeVisible();
  await expect(page.getByText('Player')).toBeVisible(); // Seat name
  
  // 5. Deal
  await page.getByRole('button', { name: 'Deal' }).click();
  
  // 6. Verify Cards Dealt (Check for card elements)
  // We can check if "Hit" and "Stand" buttons appear
  await expect(page.getByRole('button', { name: 'Hit' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Stand' })).toBeVisible();
  
  // 7. Action: Stand
  await page.getByRole('button', { name: 'Stand' }).click();
  
  // 8. Verify Round Over (Deal button should reappear)
  await expect(page.getByRole('button', { name: 'Deal' })).toBeVisible();

  // 9. Verify Styles (User Request)
  // Check Table Background Color (table-green: #0f381e -> rgb(15, 56, 30))
  // The table is the div with class 'bg-table-green'. We can find it by text inside it.
  const table = page.locator('text=BlackjackPays 3 to 2').locator('xpath=../..'); // Parent of the center info
  await expect(table).toHaveCSS('background-color', 'rgb(15, 56, 30)');

  // Check Deal Button Color (blue-600: rgb(37, 99, 235))
  const dealButton = page.getByRole('button', { name: 'Deal' });
  await expect(dealButton).toHaveCSS('background-color', 'rgb(37, 99, 235)');
});

import { test, expect } from '@playwright/test';

test.describe('Certificate Verification', () => {
  test('should verify a valid certificate', async ({ page }) => {
    await page.goto('/verify');
    
    // Fill in the certificate ID
    await page.fill('input[name="studentId"]', 'VER-2025-0001');
    
    // Click verify button
    await page.click('button[type="submit"]');
    
    // Wait for the result
    await page.waitForSelector('[data-testid="verification-result"]');
    
    // Check that the result shows as verified
    await expect(page.locator('text=Certificate Verified')).toBeVisible();
    await expect(page.locator('text=John Smith')).toBeVisible();
    await expect(page.locator('text=Certified Ethical Hacker (CEH)')).toBeVisible();
  });

  test('should show pending status for pending certificate', async ({ page }) => {
    await page.goto('/verify');
    
    // Fill in a pending certificate ID
    await page.fill('input[name="studentId"]', 'PEND-2025-0003');
    
    // Click verify button
    await page.click('button[type="submit"]');
    
    // Wait for the result
    await page.waitForSelector('[data-testid="verification-result"]');
    
    // Check that the result shows as pending
    await expect(page.locator('text=Verification Pending')).toBeVisible();
    await expect(page.locator('text=Under Review')).toBeVisible();
  });

  test('should show error for invalid certificate', async ({ page }) => {
    await page.goto('/verify');
    
    // Fill in an invalid certificate ID
    await page.fill('input[name="studentId"]', 'INVALID-123');
    
    // Click verify button
    await page.click('button[type="submit"]');
    
    // Wait for the result
    await page.waitForSelector('[data-testid="verification-result"]');
    
    // Check that the result shows as failed
    await expect(page.locator('text=Verification Failed')).toBeVisible();
    await expect(page.locator('text=Certificate not found')).toBeVisible();
  });

  test('should validate required fields', async ({ page }) => {
    await page.goto('/verify');
    
    // Try to submit without filling the form
    await page.click('button[type="submit"]');
    
    // Check that the form shows validation error
    await expect(page.locator('input[name="studentId"]')).toHaveAttribute('required');
  });
});

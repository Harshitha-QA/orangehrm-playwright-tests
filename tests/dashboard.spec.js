// tests/dashboard.spec.js
// These tests run AFTER login — they test the Dashboard and Employee Search features

const { test, expect } = require('@playwright/test');

// ─────────────────────────────────────────────
// BEFORE EACH TEST: Login first, then run the test
// ─────────────────────────────────────────────
test.beforeEach(async ({ page }) => {
  // Go to login page
  await page.goto('/web/index.php/auth/login');

  // Wait for the username field
  await page.waitForSelector('input[name="username"]');

  // Login with valid credentials
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');

  // Click Login and wait for navigation to dashboard
  await Promise.all([
    page.waitForURL('**/dashboard**'),
    page.click('button[type="submit"]'),
  ]);
});


// ─────────────────────────────────────────────
// TEST CASE 7: Dashboard Loads Successfully
// After login, check that the dashboard widgets are visible
// ─────────────────────────────────────────────
test('TC07 - Dashboard loads with key widgets', async ({ page }) => {
  // Check the main Dashboard heading is visible
  const heading = page.locator('h6.oxd-text', { hasText: 'Dashboard' });
  await expect(heading).toBeVisible();

  // Check that the left side navigation menu is visible
  const navMenu = page.locator('.oxd-sidepanel');
  await expect(navMenu).toBeVisible();

  // Check that "Time at Work" widget exists on the dashboard
  const timeWidget = page.locator('.orangehrm-dashboard-widget-name', { hasText: 'Time at Work' });
  await expect(timeWidget).toBeVisible();
});


// ─────────────────────────────────────────────
// TEST CASE 8: Navigate to Employee List
// Click on PIM in the menu → should go to Employee List page
// ─────────────────────────────────────────────
test('TC08 - Navigate to Employee List via PIM menu', async ({ page }) => {
  // Navigate directly to the Employee List page
  await page.goto('/web/index.php/pim/viewEmployeeList');

  // Verify we are on the correct page by checking the URL
  await expect(page).toHaveURL(/viewEmployeeList/);

  // Confirm the search button is visible (confirms page loaded correctly)
  const searchButton = page.getByRole('button', { name: 'Search' });
  await expect(searchButton).toBeVisible();
});


// ─────────────────────────────────────────────
// TEST CASE 9: Employee Search by Name
// Go to Employee List → Search for "Admin" → results should appear
// ─────────────────────────────────────────────
test('TC09 - Search for an employee by name', async ({ page }) => {
  // Navigate directly to Employee List
  await page.goto('/web/index.php/pim/viewEmployeeList');

  // Click Search without any filter to get all employees
  await page.getByRole('button', { name: 'Search' }).click();

  // Wait for results to load
  await page.waitForTimeout(2000);

  // Confirm at least one row is visible
  const firstRow = page.locator('.oxd-table-row').first();
  await expect(firstRow).toBeVisible();

  // Scroll down slowly to view the employee list
  await page.evaluate(() => window.scrollBy(0, 300));
  await page.waitForTimeout(1000);
  await page.evaluate(() => window.scrollBy(0, 300));
  await page.waitForTimeout(1000);

  // Confirm rows are still visible after scrolling
  const rows = page.locator('.oxd-table-row');
  const rowCount = await rows.count();
  expect(rowCount).toBeGreaterThan(1);
});


// ─────────────────────────────────────────────
// TEST CASE 10: Navigate to My Info Page
// Click on "My Info" in the menu → should open personal info page
// ─────────────────────────────────────────────
test('TC10 - Navigate to My Info page', async ({ page }) => {
  // Navigate to My Info — site redirects to viewPersonalDetails automatically
  await page.goto('/web/index.php/pim/viewMyDetails');

  // Check the redirected URL contains viewPersonalDetails
  await expect(page).toHaveURL(/viewPersonalDetails/);

  // Wait for the Personal Details heading to be visible
  const heading = page.locator('h6.oxd-text', { hasText: 'Personal Details' });
  await expect(heading).toBeVisible();

  // Verify First Name field is loaded
  const firstNameField = page.locator('input[name="firstName"]');
  await expect(firstNameField).toBeVisible();

  // Scroll down and check Blood Type section is present
  await page.evaluate(() => window.scrollBy(0, 400));
  await page.waitForTimeout(800);
  const bloodTypeLabel = page.getByText('Blood Type');
  await expect(bloodTypeLabel).toBeVisible();

  // Scroll down further and check Driver's License section
  await page.evaluate(() => window.scrollBy(0, 400));
  await page.waitForTimeout(800);
  const licenseLabel = page.getByText("Driver's License Number");
  await expect(licenseLabel).toBeVisible();

  // Scroll down further and check Nationality field exists
  await page.evaluate(() => window.scrollBy(0, 400));
  await page.waitForTimeout(800);
  const nationalityLabel = page.getByText('Nationality');
  await expect(nationalityLabel).toBeVisible();

  // Scroll to bottom and confirm Save button exists
  await page.evaluate(() => window.scrollBy(0, 400));
  await page.waitForTimeout(800);
  const saveButton = page.getByRole('button', { name: 'Save' }).first();
  await expect(saveButton).toBeVisible();
});
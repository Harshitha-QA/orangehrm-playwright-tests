// tests/login.spec.js
// This file contains all our automated test cases for OrangeHRM
// Each "test" block is one test case

const { test, expect } = require('@playwright/test');

// ─────────────────────────────────────────────
// BEFORE EACH TEST: Open the login page
// This runs automatically before every test below
// ─────────────────────────────────────────────
test.beforeEach(async ({ page }) => {
  // Go to the OrangeHRM login page
  await page.goto('/web/index.php/auth/login');

  // Wait until the username field is visible before doing anything
  await page.waitForSelector('input[name="username"]');
});


// ─────────────────────────────────────────────
// TEST CASE 1: Valid Login
// Enter correct username and password → should reach Dashboard
// ─────────────────────────────────────────────
test('TC01 - Valid login with correct credentials', async ({ page }) => {
  // Type the username into the username field
  await page.fill('input[name="username"]', 'Admin');

  // Type the password into the password field
  await page.fill('input[name="password"]', 'admin123');

  // Click the Login button and wait for navigation to dashboard
  await Promise.all([
    page.waitForURL('**/dashboard**'),
    page.click('button[type="submit"]'),
  ]);

  // After login, check that the page URL contains dashboard
  await expect(page).toHaveURL(/dashboard/);

  // Also confirm the Dashboard heading is visible on screen
  const heading = page.locator('h6.oxd-text', { hasText: 'Dashboard' });
  await expect(heading).toBeVisible();
});


// ─────────────────────────────────────────────
// TEST CASE 2: Invalid Login - Wrong Password
// Enter correct username but wrong password → should show error
// ─────────────────────────────────────────────
test('TC02 - Invalid login with wrong password', async ({ page }) => {
  // Type the correct username
  await page.fill('input[name="username"]', 'Admin');

  // Type a wrong password
  await page.fill('input[name="password"]', 'wrongpassword123');

  // Click Login
  await page.click('button[type="submit"]');

  // An error alert should appear — let's check for it
  const errorAlert = page.locator('.oxd-alert-content-text');
  await expect(errorAlert).toBeVisible();
  await expect(errorAlert).toContainText('Invalid credentials');
});


// ─────────────────────────────────────────────
// TEST CASE 3: Invalid Login - Wrong Username
// Enter wrong username → should show error
// ─────────────────────────────────────────────
test('TC03 - Invalid login with wrong username', async ({ page }) => {
  // Type a username that does not exist
  await page.fill('input[name="username"]', 'fakeuser999');

  // Type any password
  await page.fill('input[name="password"]', 'admin123');

  // Click Login
  await page.click('button[type="submit"]');

  // Error message should appear
  const errorAlert = page.locator('.oxd-alert-content-text');
  await expect(errorAlert).toBeVisible();
  await expect(errorAlert).toContainText('Invalid credentials');
});


// ─────────────────────────────────────────────
// TEST CASE 4: Empty Fields Validation
// Click Login without typing anything → should show validation messages
// ─────────────────────────────────────────────
test('TC04 - Login with empty username and password', async ({ page }) => {
  // Do NOT fill in any fields — just click Login directly
  await page.click('button[type="submit"]');

  // The page should show "Required" error messages under the fields
  const requiredErrors = page.locator('.oxd-input-field-error-message');

  // There should be 2 error messages (one for username, one for password)
  await expect(requiredErrors).toHaveCount(2);

  // Both should say "Required"
  await expect(requiredErrors.first()).toContainText('Required');
  await expect(requiredErrors.last()).toContainText('Required');
});


// ─────────────────────────────────────────────
// TEST CASE 5: Verify Login Page Elements
// Check that all important elements are visible on the login page
// ─────────────────────────────────────────────
test('TC05 - Login page elements are visible', async ({ page }) => {
  // Check that the OrangeHRM logo is visible
  const logo = page.locator('.orangehrm-login-logo');
  await expect(logo).toBeVisible();

  // Check that the username input field is visible
  const usernameField = page.locator('input[name="username"]');
  await expect(usernameField).toBeVisible();

  // Check that the password input field is visible
  const passwordField = page.locator('input[name="password"]');
  await expect(passwordField).toBeVisible();

  // Check that the Login button is visible
  const loginButton = page.locator('button[type="submit"]');
  await expect(loginButton).toBeVisible();

  // Check that the Login button text says "Login"
  await expect(loginButton).toContainText('Login');
});


// ─────────────────────────────────────────────
// TEST CASE 6: Logout Functionality
// Login successfully → then click Logout → should return to login page
// ─────────────────────────────────────────────
test('TC06 - Successful logout after login', async ({ page }) => {
  // Step 1: Login with valid credentials
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');

  // Step 2: Wait for Dashboard to load
  await expect(page).toHaveURL(/dashboard/);

  // Step 3: Click on the user profile icon (top right corner)
  await page.click('.oxd-userdropdown-tab');

  // Step 4: Click "Logout" from the dropdown menu
  await page.getByRole('menuitem', { name: 'Logout' }).click();

  // Step 5: After logout, we should be back on the login page
  await expect(page).toHaveURL(/login/);

  // Also confirm the Login button is visible again
  const loginButton = page.locator('button[type="submit"]');
  await expect(loginButton).toBeVisible();
});

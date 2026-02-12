// Login functionality tests
const { test, expect } = require('./test-base');
const users = require('../test-data/users.json');

test.describe('Login Functionality Tests', () => {

  test.describe('Positive Login Scenarios', () => {
    users.validUsers.forEach(user => {
      test(`Login as ${user.role}`, async ({ page, loginPage }) => {
        await loginPage.goto();
        await loginPage.login(user.email, user.password);

        await expect(page.getByRole('heading', { name: 'Featured Products' })).toBeVisible();
        await expect(loginPage.loginBtn).not.toBeVisible();

        await expect(loginPage.userName).toContainText(user.userName);
        await expect(loginPage.userEmail).toContainText(user.email);

        await loginPage.logout();
        await expect(loginPage.loginBtn).toBeVisible();
      });
    });
  });

  test.describe('Negative Login Scenarios', () => {
    users.invalidCredentials.forEach(user => {
      test(`Login with ${user.name}`, async ({ page, loginPage }) => {
        await loginPage.goto();
        await loginPage.login(user.email, user.password);

        await expect(loginPage.notification).toBeVisible();
        await expect(loginPage.notification).toContainText('Invalid email or password');

        await expect(loginPage.loginBtn).toBeVisible();
        await expect(page.getByRole('heading', { name: 'Featured Products' })).not.toBeVisible();
      });
    });
  });

  test.describe('Registration and Login Flow', () => {
    test('Register new user and login', async ({ page, loginPage }) => {
      const timestamp = Date.now();
      const newUser = {
        firstName: 'Test',
        lastName: 'User',
        email: `testuser${timestamp}@example.com`,
        password: 'test123456',
        confirmPassword: 'test123456',
        phone: '+1234567890'
      };

      await loginPage.goto();
      await loginPage.register(newUser);

      await expect(loginPage.notification).toBeVisible();
      await expect(loginPage.notification).toContainText('Account created successfully');
      await expect(loginPage.loginBtn).toBeVisible();

      await loginPage.login(newUser.email, newUser.password);

      await expect(page.getByRole('heading', { name: 'Featured Products' })).toBeVisible();
      await expect(loginPage.userName).toContainText(`${newUser.firstName} ${newUser.lastName}`);
      await expect(loginPage.userEmail).toContainText(newUser.email);

      await loginPage.logout();
      await expect(loginPage.loginBtn).toBeVisible();
    });
  });

});
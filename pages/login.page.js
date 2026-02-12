class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.locator('#email');
    this.password = page.locator('#password');
    this.loginBtn = page.getByRole('button', { name: 'Sign In' });
    this.logoutBtn = page.getByRole('button', { name: 'Logout' });
    this.userName = page.locator('#userName');
    this.userEmail = page.locator('#userEmail');
    this.notification = page.locator('#notification');

    this.createAccountBtn = page.getByRole('button', { name: 'Create New Account' });
    this.regFirstName = page.locator('#regFirstName');
    this.regLastName = page.locator('#regLastName');
    this.regEmail = page.locator('#regEmail');
    this.regPassword = page.locator('#regPassword');
    this.regConfirmPassword = page.locator('#regConfirmPassword');
    this.regPhone = page.locator('#regPhone');
    this.agreeTerms = page.locator('#agreeTerms');
    this.createAccountSubmitBtn = page.locator('#registrationForm button[type="submit"]');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginBtn.click();
  }

  async register(userData) {
    await this.createAccountBtn.click();

    await this.regFirstName.fill(userData.firstName);
    await this.regLastName.fill(userData.lastName);
    await this.regEmail.fill(userData.email);
    await this.regPassword.fill(userData.password);
    await this.regConfirmPassword.fill(userData.confirmPassword);
    if (userData.phone) {
      await this.regPhone.fill(userData.phone);
    }
    await this.agreeTerms.check();

    await this.createAccountSubmitBtn.click();
  }

  async logout() {
    await this.logoutBtn.click();
  }
}

module.exports = { LoginPage };


/**
 * Page Object Model for Login Page
 * Encapsulates all locators and actions for the Login page
 */
class LoginPage {
  constructor() {
    // Element locators
    this.emailInput = '#email';
    this.passwordInput = '#password';
    this.submitButton = '#submitBtn';
    this.messageDiv = '#message';
    this.emailError = '#emailError';
    this.passwordError = '#passwordError';
    this.pageTitle = '#pageTitle';
    this.toggleLink = '.toggle-link a';
  }

  /**
   * Get all page elements
   * @returns {object} - Object containing all element locators
   */
  getElements() {
    return {
      emailInput: this.emailInput,
      passwordInput: this.passwordInput,
      submitButton: this.submitButton,
      messageDiv: this.messageDiv,
      emailError: this.emailError,
      passwordError: this.passwordError,
      pageTitle: this.pageTitle,
      toggleLink: this.toggleLink
    };
  }

  /**
   * Enter email in the email input field
   * @param {object} browserOrPage - Browser or page object
   * @param {string} email - Email to enter
   */
  async enterEmail(browserOrPage, email) {
    const element = await browserOrPage.$(this.emailInput);
    if (!element) throw new Error('Email input not found');
    await element.setValue(email);
  }

  /**
   * Enter password in the password input field
   * @param {object} browserOrPage - Browser or page object
   * @param {string} password - Password to enter
   */
  async enterPassword(browserOrPage, password) {
    const element = await browserOrPage.$(this.passwordInput);
    if (!element) throw new Error('Password input not found');
    await element.setValue(password);
  }

  /**
   * Submit the login form
   * @param {object} browserOrPage - Browser or page object
   */
  async submitForm(browserOrPage) {
    const button = await browserOrPage.$(this.submitButton);
    if (!button) throw new Error('Submit button not found');
    await button.click();
  }

  /**
   * Clear email input
   * @param {object} browserOrPage - Browser or page object
   */
  async clearEmail(browserOrPage) {
    const element = await browserOrPage.$(this.emailInput);
    if (!element) throw new Error('Email input not found');
    await element.clearValue();
  }

  /**
   * Clear password input
   * @param {object} browserOrPage - Browser or page object
   */
  async clearPassword(browserOrPage) {
    const element = await browserOrPage.$(this.passwordInput);
    if (!element) throw new Error('Password input not found');
    await element.clearValue();
  }

  /**
   * Get success message text
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Message text
   */
  async getSuccessMessage(browserOrPage) {
    const element = await browserOrPage.$(this.messageDiv);
    if (!element) throw new Error('Message div not found');
    const text = await element.getText();
    return text;
  }

  /**
   * Get error message text
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Error message text
   */
  async getErrorMessage(browserOrPage) {
    const element = await browserOrPage.$(this.messageDiv);
    if (!element) throw new Error('Message div not found');
    const text = await element.getText();
    return text;
  }

  /**
   * Get email field error
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Error text
   */
  async getEmailError(browserOrPage) {
    const element = await browserOrPage.$(this.emailError);
    if (!element) throw new Error('Email error not found');
    const text = await element.getText();
    return text;
  }

  /**
   * Get password field error
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Error text
   */
  async getPasswordError(browserOrPage) {
    const element = await browserOrPage.$(this.passwordError);
    if (!element) throw new Error('Password error not found');
    const text = await element.getText();
    return text;
  }

  /**
   * Check if email error is visible
   * @param {object} browserOrPage - Browser or page object
   * @returns {boolean} - True if visible
   */
  async isEmailErrorVisible(browserOrPage) {
    const element = await browserOrPage.$(this.emailError);
    if (!element) return false;
    const displayed = await element.isDisplayed();
    return displayed;
  }

  /**
   * Check if password error is visible
   * @param {object} browserOrPage - Browser or page object
   * @returns {boolean} - True if visible
   */
  async isPasswordErrorVisible(browserOrPage) {
    const element = await browserOrPage.$(this.passwordError);
    if (!element) return false;
    const displayed = await element.isDisplayed();
    return displayed;
  }

  /**
   * Verify page title
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Page title text
   */
  async getPageTitle(browserOrPage) {
    const element = await browserOrPage.$(this.pageTitle);
    if (!element) throw new Error('Page title not found');
    return await element.getText();
  }

  /**
   * Login with credentials (combined action)
   * @param {object} browserOrPage - Browser or page object
   * @param {string} email - User email
   * @param {string} password - User password
   */
  async login(browserOrPage, email, password) {
    await this.clearEmail(browserOrPage);
    await this.clearPassword(browserOrPage);
    await this.enterEmail(browserOrPage, email);
    await this.enterPassword(browserOrPage, password);
    await this.submitForm(browserOrPage);
  }

  /**
   * Get email input value
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Email input value
   */
  async getEmailValue(browserOrPage) {
    const element = await browserOrPage.$(this.emailInput);
    if (!element) throw new Error('Email input not found');
    return await element.getValue();
  }

  /**
   * Get password input value
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Password input value
   */
  async getPasswordValue(browserOrPage) {
    const element = await browserOrPage.$(this.passwordInput);
    if (!element) throw new Error('Password input not found');
    return await element.getValue();
  }

  /**
   * Check if message is success message
   * @param {object} browserOrPage - Browser or page object
   * @returns {boolean} - True if success class present
   */
  async isSuccessMessage(browserOrPage) {
    const element = await browserOrPage.$(this.messageDiv);
    if (!element) return false;
    const classList = await element.getAttribute('class');
    return classList.includes('success');
  }

  /**
   * Check if message is error message
   * @param {object} browserOrPage - Browser or page object
   * @returns {boolean} - True if error class present
   */
  async isErrorMessage(browserOrPage) {
    const element = await browserOrPage.$(this.messageDiv);
    if (!element) return false;
    const classList = await element.getAttribute('class');
    return classList.includes('error');
  }
}

module.exports = LoginPage;

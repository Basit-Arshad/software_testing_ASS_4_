/**
 * Page Object Model for Signup Page
 * Encapsulates all locators and actions for the Signup page
 */
class SignupPage {
  constructor() {
    // Element locators
    this.usernameInput = '#username';
    this.emailInput = '#email';
    this.passwordInput = '#password';
    this.confirmPasswordInput = '#confirmPassword';
    this.submitButton = '#submitBtn';
    this.messageDiv = '#message';
    this.usernameError = '#usernameError';
    this.emailError = '#emailError';
    this.passwordError = '#passwordError';
    this.confirmPasswordError = '#confirmPasswordError';
    this.pageTitle = '#pageTitle';
    this.toggleLink = '.toggle-link a';
    this.strengthMeter = '#strengthMeter';
    this.strengthText = '#strengthText';
  }

  /**
   * Get all page elements
   * @returns {object} - Object containing all element locators
   */
  getElements() {
    return {
      usernameInput: this.usernameInput,
      emailInput: this.emailInput,
      passwordInput: this.passwordInput,
      confirmPasswordInput: this.confirmPasswordInput,
      submitButton: this.submitButton,
      messageDiv: this.messageDiv,
      usernameError: this.usernameError,
      emailError: this.emailError,
      passwordError: this.passwordError,
      confirmPasswordError: this.confirmPasswordError,
      pageTitle: this.pageTitle,
      toggleLink: this.toggleLink,
      strengthMeter: this.strengthMeter,
      strengthText: this.strengthText
    };
  }

  /**
   * Enter username
   * @param {object} browserOrPage - Browser or page object
   * @param {string} username - Username to enter
   */
  async enterUsername(browserOrPage, username) {
    const element = await browserOrPage.$(this.usernameInput);
    if (!element) throw new Error('Username input not found');
    await element.setValue(username);
  }

  /**
   * Enter email
   * @param {object} browserOrPage - Browser or page object
   * @param {string} email - Email to enter
   */
  async enterEmail(browserOrPage, email) {
    const element = await browserOrPage.$(this.emailInput);
    if (!element) throw new Error('Email input not found');
    await element.setValue(email);
  }

  /**
   * Enter password
   * @param {object} browserOrPage - Browser or page object
   * @param {string} password - Password to enter
   */
  async enterPassword(browserOrPage, password) {
    const element = await browserOrPage.$(this.passwordInput);
    if (!element) throw new Error('Password input not found');
    await element.setValue(password);
  }

  /**
   * Enter confirm password
   * @param {object} browserOrPage - Browser or page object
   * @param {string} password - Password to confirm
   */
  async enterConfirmPassword(browserOrPage, password) {
    const element = await browserOrPage.$(this.confirmPasswordInput);
    if (!element) throw new Error('Confirm password input not found');
    await element.setValue(password);
  }

  /**
   * Submit the signup form
   * @param {object} browserOrPage - Browser or page object
   */
  async submitForm(browserOrPage) {
    const button = await browserOrPage.$(this.submitButton);
    if (!button) throw new Error('Submit button not found');
    await button.click();
  }

  /**
   * Register with all fields (combined action)
   * @param {object} browserOrPage - Browser or page object
   * @param {string} username - Username
   * @param {string} email - Email
   * @param {string} password - Password
   * @param {string} confirmPassword - Confirm password
   */
  async signup(browserOrPage, username, email, password, confirmPassword) {
    await this.enterUsername(browserOrPage, username);
    await this.enterEmail(browserOrPage, email);
    await this.enterPassword(browserOrPage, password);
    await this.enterConfirmPassword(browserOrPage, confirmPassword);
    await this.submitForm(browserOrPage);
  }

  /**
   * Get success message
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Message text
   */
  async getSuccessMessage(browserOrPage) {
    const element = await browserOrPage.$(this.messageDiv);
    if (!element) throw new Error('Message div not found');
    return await element.getText();
  }

  /**
   * Get error message
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Error message text
   */
  async getErrorMessage(browserOrPage) {
    const element = await browserOrPage.$(this.messageDiv);
    if (!element) throw new Error('Message div not found');
    return await element.getText();
  }

  /**
   * Get username error
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Error text
   */
  async getUsernameError(browserOrPage) {
    const element = await browserOrPage.$(this.usernameError);
    if (!element) throw new Error('Username error not found');
    return await element.getText();
  }

  /**
   * Get email error
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Error text
   */
  async getEmailError(browserOrPage) {
    const element = await browserOrPage.$(this.emailError);
    if (!element) throw new Error('Email error not found');
    return await element.getText();
  }

  /**
   * Get password error
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Error text
   */
  async getPasswordError(browserOrPage) {
    const element = await browserOrPage.$(this.passwordError);
    if (!element) throw new Error('Password error not found');
    return await element.getText();
  }

  /**
   * Get confirm password error
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Error text
   */
  async getConfirmPasswordError(browserOrPage) {
    const element = await browserOrPage.$(this.confirmPasswordError);
    if (!element) throw new Error('Confirm password error not found');
    return await element.getText();
  }

  /**
   * Check if username error is visible
   * @param {object} browserOrPage - Browser or page object
   * @returns {boolean} - True if visible
   */
  async isUsernameErrorVisible(browserOrPage) {
    const element = await browserOrPage.$(this.usernameError);
    if (!element) return false;
    const displayed = await element.isDisplayed();
    return displayed;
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
   * Check if message is success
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
   * Check if message is error
   * @param {object} browserOrPage - Browser or page object
   * @returns {boolean} - True if error class present
   */
  async isErrorMessage(browserOrPage) {
    const element = await browserOrPage.$(this.messageDiv);
    if (!element) return false;
    const classList = await element.getAttribute('class');
    return classList.includes('error');
  }

  /**
   * Get page title
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Page title text
   */
  async getPageTitle(browserOrPage) {
    const element = await browserOrPage.$(this.pageTitle);
    if (!element) throw new Error('Page title not found');
    return await element.getText();
  }

  /**
   * Clear username
   * @param {object} browserOrPage - Browser or page object
   */
  async clearUsername(browserOrPage) {
    const element = await browserOrPage.$(this.usernameInput);
    if (!element) throw new Error('Username input not found');
    await element.clearValue();
  }

  /**
   * Clear email
   * @param {object} browserOrPage - Browser or page object
   */
  async clearEmail(browserOrPage) {
    const element = await browserOrPage.$(this.emailInput);
    if (!element) throw new Error('Email input not found');
    await element.clearValue();
  }

  /**
   * Clear password
   * @param {object} browserOrPage - Browser or page object
   */
  async clearPassword(browserOrPage) {
    const element = await browserOrPage.$(this.passwordInput);
    if (!element) throw new Error('Password input not found');
    await element.clearValue();
  }

  /**
   * Clear confirm password
   * @param {object} browserOrPage - Browser or page object
   */
  async clearConfirmPassword(browserOrPage) {
    const element = await browserOrPage.$(this.confirmPasswordInput);
    if (!element) throw new Error('Confirm password input not found');
    await element.clearValue();
  }

  /**
   * Get strength meter width
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Width value
   */
  async getStrengthMeterWidth(browserOrPage) {
    const element = await browserOrPage.$(this.strengthMeter);
    if (!element) throw new Error('Strength meter not found');
    return await element.getCSSProperty('width');
  }

  /**
   * Get strength text
   * @param {object} browserOrPage - Browser or page object
   * @returns {string} - Strength text
   */
  async getStrengthText(browserOrPage) {
    const element = await browserOrPage.$(this.strengthText);
    if (!element) throw new Error('Strength text not found');
    return await element.getText();
  }
}

module.exports = SignupPage;

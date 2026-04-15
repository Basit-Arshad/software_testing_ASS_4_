/**
 * Test Utilities and Helpers
 * Reusable functions for test automation
 */

/**
 * Generate random email for testing
 * @returns {string} - Random email address
 */
function generateRandomEmail() {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 15);
  return `test_${timestamp}_${random}@example.com`;
}

/**
 * Generate random username
 * @returns {string} - Random username
 */
function generateRandomUsername() {
  const random = Math.random().toString(36).substring(2, 8);
  return `user_${Date.now()}_${random}`;
}

/**
 * Validate if response follows standard format
 * @param {object} response - Response object
 * @returns {boolean} - True if valid format
 */
function isValidResponseFormat(response) {
  return (
    response &&
    typeof response === 'object' &&
    'success' in response &&
    'message' in response
  );
}

/**
 * Wait for specified milliseconds
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise}
 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate test data sets for boundary testing
 * @returns {array} - Array of test data
 */
function getBoundaryTestData() {
  return [
    { input: '', description: 'empty string' },
    { input: ' ', description: 'single space' },
    { input: 'a', description: 'single character' },
    { input: 'ab', description: 'two characters' },
    { input: 'abc', description: 'exactly 3 characters' },
    { input: 'a'.repeat(100), description: 'very long input' },
    { input: null, description: 'null' },
    { input: undefined, description: 'undefined' },
  ];
}

/**
 * Generate common invalid inputs for security testing
 * @returns {array} - Array of malicious inputs
 */
function getSecurityTestInputs() {
  return [
    "'; DROP TABLE users; --",
    "<script>alert('xss')</script>",
    "admin' --",
    "1' OR '1'='1",
    "${process.env.SECRET}",
    "../../etc/passwd",
    "<img src=x onerror='alert(1)'>",
    "\\x3cscript\\x3e",
  ];
}

/**
 * Generate strong passwords for testing
 * @returns {array} - Array of strong passwords
 */
function getStrongPasswords() {
  return [
    'SecurePass123!@#',
    'MyP@ssw0rd',
    'Test@123Password',
    'C0mplex!Password',
    'Str0ng$Secure#Pass',
  ];
}

/**
 * Generate weak passwords for testing
 * @returns {array} - Array of weak passwords
 */
function getWeakPasswords() {
  return [
    '123456',
    'password',
    'abc123',
    '111111',
    'qwerty',
    'aaaaaa'
  ];
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Create test user object with defaults
 * @param {object} overrides - Override default values
 * @returns {object} - User test object
 */
function createTestUser(overrides = {}) {
  return {
    username: generateRandomUsername(),
    email: generateRandomEmail(),
    password: 'TestPass@123',
    confirmPassword: 'TestPass@123',
    ...overrides
  };
}

/**
 * Assert response contains expected fields
 * @param {object} response - Response to check
 * @param {array} fields - Expected fields
 * @returns {boolean} - True if all fields present
 */
function hasAllFields(response, fields) {
  return fields.every(field => field in response);
}

/**
 * Get mock session data
 * @returns {object} - Mock session object
 */
function getMockSession() {
  return {
    user: {
      email: 'test@example.com',
      username: 'testuser'
    },
    id: Math.random().toString(36).substring(7)
  };
}

/**
 * Parse and log test results
 * @param {object} results - Test results object
 */
function logTestResults(results) {
  console.log('\n=== TEST RESULTS ===');
  console.log(`Total: ${results.total}`);
  console.log(`Passed: ${results.passed}`);
  console.log(`Failed: ${results.failed}`);
  console.log(`Duration: ${results.duration}ms`);
}

module.exports = {
  generateRandomEmail,
  generateRandomUsername,
  isValidResponseFormat,
  delay,
  getBoundaryTestData,
  getSecurityTestInputs,
  getStrongPasswords,
  getWeakPasswords,
  isValidEmail,
  createTestUser,
  hasAllFields,
  getMockSession,
  logTestResults
};

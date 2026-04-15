/**
 * Email Validation
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function validateEmail(email) {
  if (!email || typeof email !== 'string') {
    return false;
  }
  
  // Basic email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

/**
 * Password Validation
 * @param {string} password - Password to validate
 * @returns {boolean} - True if valid (>= 6 characters), false otherwise
 */
function validatePassword(password) {
  if (!password || typeof password !== 'string') {
    return false;
  }
  return password.length >= 6;
}

/**
 * Username Validation
 * @param {string} username - Username to validate
 * @returns {boolean} - True if valid (>= 3 characters), false otherwise
 */
function validateUsername(username) {
  if (!username || typeof username !== 'string') {
    return false;
  }
  return username.length >= 3;
}

/**
 * Enhanced Email Validation with specific error checks
 * @param {string} email - Email to validate
 * @returns {object} - { isValid: boolean, error: string }
 */
function validateEmailDetailed(email) {
  if (!email) {
    return { isValid: false, error: 'Email is empty' };
  }

  if (typeof email !== 'string') {
    return { isValid: false, error: 'Email must be a string' };
  }

  if (!email.includes('@')) {
    return { isValid: false, error: 'Missing @ symbol' };
  }

  const parts = email.split('@');
  if (parts.length !== 2) {
    return { isValid: false, error: 'Invalid email format' };
  }

  if (!parts[1].includes('.')) {
    return { isValid: false, error: 'Missing domain' };
  }

  const domain = parts[1];
  const domainParts = domain.split('.');
  if (domainParts.some(part => !part)) {
    return { isValid: false, error: 'Invalid domain format' };
  }

  return { isValid: true, error: null };
}

/**
 * Check for special characters
 * @param {string} input - Input to check
 * @returns {boolean} - True if contains special characters
 */
function hasSpecialCharacters(input) {
  const specialCharRegex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;
  return specialCharRegex.test(input);
}

/**
 * Check password strength
 * @param {string} password - Password to check
 * @returns {object} - { strength: string, score: number }
 */
function checkPasswordStrength(password) {
  let score = 0;

  if (password.length >= 6) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (hasSpecialCharacters(password)) score++;

  const strengths = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
  return {
    strength: strengths[score] || 'Weak',
    score: score
  };
}

module.exports = {
  validateEmail,
  validatePassword,
  validateUsername,
  validateEmailDetailed,
  hasSpecialCharacters,
  checkPasswordStrength
};

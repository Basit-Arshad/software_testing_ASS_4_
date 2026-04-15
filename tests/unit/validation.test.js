const { expect } = require('chai');
const {
  validateEmail,
  validatePassword,
  validateUsername,
  validateEmailDetailed,
  hasSpecialCharacters,
  checkPasswordStrength
} = require('../../src/validators');

describe('Unit Tests: Validation Logic', () => {
  
  // =================== EMAIL VALIDATION ===================
  describe('Email Validation', () => {
    
    it('TC-U-EMAIL-001: Should validate a correctly formatted email', () => {
      const result = validateEmail('user@example.com');
      expect(result).to.be.true;
    });

    it('TC-U-EMAIL-002: Should validate email with sub-domain', () => {
      const result = validateEmail('user@mail.example.co.uk');
      expect(result).to.be.true;
    });

    it('TC-U-EMAIL-003: Should reject email with missing @ symbol', () => {
      const result = validateEmail('userexample.com');
      expect(result).to.be.false;
    });

    it('TC-U-EMAIL-004: Should reject email with missing domain', () => {
      const result = validateEmail('user@');
      expect(result).to.be.false;
    });

    it('TC-U-EMAIL-005: Should reject empty email', () => {
      const result = validateEmail('');
      expect(result).to.be.false;
    });

    it('TC-U-EMAIL-006: Should reject null email', () => {
      const result = validateEmail(null);
      expect(result).to.be.false;
    });

    it('TC-U-EMAIL-007: Should reject undefined email', () => {
      const result = validateEmail(undefined);
      expect(result).to.be.false;
    });

    it('TC-U-EMAIL-008: Should reject email with spaces', () => {
      const result = validateEmail('user @example.com');
      expect(result).to.be.false;
    });

    it('TC-U-EMAIL-009: Should reject email without extension', () => {
      const result = validateEmail('user@domain');
      expect(result).to.be.false;
    });

    it('TC-U-EMAIL-010: Should reject email with multiple @ symbols', () => {
      // The regex requires [^@] between @ symbols, so this fails
      const result = validateEmail('user@@example.com');
      expect(result).to.be.false;
    });

    // Detailed email validation
    it('TC-U-EMAIL-DETAILED-001: Detailed validation for valid email', () => {
      const result = validateEmailDetailed('user@example.com');
      expect(result.isValid).to.be.true;
      expect(result.error).to.be.null;
    });

    it('TC-U-EMAIL-DETAILED-002: Detailed validation detects missing @ symbol', () => {
      const result = validateEmailDetailed('userexample.com');
      expect(result.isValid).to.be.false;
      expect(result.error).to.equal('Missing @ symbol');
    });

    it('TC-U-EMAIL-DETAILED-003: Detailed validation detects missing domain', () => {
      const result = validateEmailDetailed('user@');
      expect(result.isValid).to.be.false;
      expect(result.error).to.equal('Missing domain');
    });

    it('TC-U-EMAIL-DETAILED-004: Detailed validation detects empty email', () => {
      const result = validateEmailDetailed('');
      expect(result.isValid).to.be.false;
      expect(result.error).to.equal('Email is empty');
    });

    it('TC-U-EMAIL-DETAILED-005: Detailed validation detects missing domain extension', () => {
      const result = validateEmailDetailed('user@domain');
      expect(result.isValid).to.be.false;
      expect(result.error).to.equal('Missing domain');
    });
  });

  // =================== PASSWORD VALIDATION ===================
  describe('Password Validation', () => {
    
    it('TC-U-PASSWORD-001: Should validate password with 6 characters', () => {
      const result = validatePassword('Pass@1');
      expect(result).to.be.true;
    });

    it('TC-U-PASSWORD-002: Should validate password with more than 6 characters', () => {
      const result = validatePassword('MySecurePassword123');
      expect(result).to.be.true;
    });

    it('TC-U-PASSWORD-003: Should reject password with less than 6 characters', () => {
      const result = validatePassword('Pass@');
      expect(result).to.be.false;
    });

    it('TC-U-PASSWORD-004: Should reject short password (5 characters)', () => {
      const result = validatePassword('12345');
      expect(result).to.be.false;
    });

    it('TC-U-PASSWORD-005: Should reject empty password', () => {
      const result = validatePassword('');
      expect(result).to.be.false;
    });

    it('TC-U-PASSWORD-006: Should reject null password', () => {
      const result = validatePassword(null);
      expect(result).to.be.false;
    });

    it('TC-U-PASSWORD-007: Should reject undefined password', () => {
      const result = validatePassword(undefined);
      expect(result).to.be.false;
    });

    it('TC-U-PASSWORD-008: Should validate password with special characters', () => {
      const result = validatePassword('Pass!@#$%^');
      expect(result).to.be.true;
    });

    it('TC-U-PASSWORD-009: Should validate password with numbers', () => {
      const result = validatePassword('Password123');
      expect(result).to.be.true;
    });

    it('TC-U-PASSWORD-010: Should validate password with mixed case', () => {
      const result = validatePassword('MyPassword');
      expect(result).to.be.true;
    });

    it('TC-U-PASSWORD-011: Should validate very long password', () => {
      const result = validatePassword('VeryLongPasswordWith123!@#$%^&*()AllCharacterTypes');
      expect(result).to.be.true;
    });
  });

  // =================== USERNAME VALIDATION ===================
  describe('Username Validation', () => {
    
    it('TC-U-USERNAME-001: Should validate username with 3 characters', () => {
      const result = validateUsername('abc');
      expect(result).to.be.true;
    });

    it('TC-U-USERNAME-002: Should validate username with more than 3 characters', () => {
      const result = validateUsername('validuser');
      expect(result).to.be.true;
    });

    it('TC-U-USERNAME-003: Should reject username with 2 characters', () => {
      const result = validateUsername('ab');
      expect(result).to.be.false;
    });

    it('TC-U-USERNAME-004: Should reject username with 1 character', () => {
      const result = validateUsername('a');
      expect(result).to.be.false;
    });

    it('TC-U-USERNAME-005: Should reject empty username', () => {
      const result = validateUsername('');
      expect(result).to.be.false;
    });

    it('TC-U-USERNAME-006: Should reject null username', () => {
      const result = validateUsername(null);
      expect(result).to.be.false;
    });

    it('TC-U-USERNAME-007: Should reject undefined username', () => {
      const result = validateUsername(undefined);
      expect(result).to.be.false;
    });

    it('TC-U-USERNAME-008: Should validate username with numbers', () => {
      const result = validateUsername('user123');
      expect(result).to.be.true;
    });

    it('TC-U-USERNAME-009: Should validate username with special characters allowed', () => {
      const result = validateUsername('user_123');
      expect(result).to.be.true;
    });

    it('TC-U-USERNAME-010: Should validate long username', () => {
      const result = validateUsername('VeryLongUsernameWith32Characters');
      expect(result).to.be.true;
    });
  });

  // =================== SPECIAL CHARACTERS CHECK ===================
  describe('Special Characters Detection', () => {
    
    it('TC-U-SPECIAL-001: Should detect special characters in string', () => {
      const result = hasSpecialCharacters('password!');
      expect(result).to.be.true;
    });

    it('TC-U-SPECIAL-002: Should detect multiple special characters', () => {
      const result = hasSpecialCharacters('p@ss#word!');
      expect(result).to.be.true;
    });

    it('TC-U-SPECIAL-003: Should not false positive on alphanumeric', () => {
      const result = hasSpecialCharacters('password123');
      expect(result).to.be.false;
    });

    it('TC-U-SPECIAL-004: Should detect all common special characters', () => {
      const specialChars = ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '_', '+', '-', '='];
      specialChars.forEach(char => {
        const result = hasSpecialCharacters(`pass${char}word`);
        expect(result).to.be.true;
      });
    });
  });

  // =================== PASSWORD STRENGTH CHECK ===================
  describe('Password Strength Checking', () => {
    
    it('TC-U-STRENGTH-001: Should rate password with numbers as Good', () => {
      const result = checkPasswordStrength('123456');
      // Score: 6chars(+1) + numbers(+1) = 2 → strengths[2] = 'Good'
      expect(result.strength).to.equal('Good');
    });

    it('TC-U-STRENGTH-002: Should rate password with uppercase as Fair+', () => {
      const result = checkPasswordStrength('Pass123');
      expect(['Fair', 'Good', 'Strong', 'Very Strong']).to.include(result.strength);
    });

    it('TC-U-STRENGTH-003: Should rate password with uppercase and numbers as Good+', () => {
      const result = checkPasswordStrength('Password123');
      expect(['Good', 'Strong', 'Very Strong']).to.include(result.strength);
    });

    it('TC-U-STRENGTH-004: Should rate password with special characters high', () => {
      const result = checkPasswordStrength('Pass!@#123');
      expect(['Strong', 'Very Strong']).to.include(result.strength);
    });

    it('TC-U-STRENGTH-005: Should give score for long password', () => {
      const result = checkPasswordStrength('VeryLongPasswordWith12345!@#$%^');
      expect(result.score).to.be.greaterThan(3);
    });

    it('TC-U-STRENGTH-006: Should rate complex password as Very Strong', () => {
      const result = checkPasswordStrength('MyP@ssw0rd!');
      expect(['Strong', 'Very Strong']).to.include(result.strength);
    });
  });
});

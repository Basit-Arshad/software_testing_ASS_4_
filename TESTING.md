# Test Execution Guide

## Quick Start

### Prerequisites
- Node.js v18+
- npm v9+
- Mocha & Chai installed

## Unit Tests

### Run All Unit Tests
```bash
npm run test:unit
```

### Run Specific Test Category
```bash
# Email validation tests
mocha tests/unit/validation.test.js --grep "Email Validation"

# Password tests
mocha tests/unit/validation.test.js --grep "Password"

# Username tests
mocha tests/unit/validation.test.js --grep "Username"
```

### Test Output
- ✓ Passing test
- × Failing test
- 1) Test name with error details

## Integration Tests

### Run All Integration Tests
```bash
npm run test:integration
```

### Run Specific API Tests
```bash
# Login endpoint tests
mocha tests/integration/auth.test.js --grep "POST /api/login"

# Signup endpoint tests
mocha tests/integration/auth.test.js --grep "POST /api/signup"

# Advanced scenarios
mocha tests/integration/auth.test.js --grep "Advanced"
```

## Test Reports

### Generate JSON Report
```bash
mocha tests/**/*.test.js --reporter json > test-results.json
```

### Full Test Run with Report
```bash
npm test
```

## Test Coverage

### Expected Coverage
- Unit Tests: 46 tests covering validators
- Integration Tests: 30 tests covering endpoints and scenarios
- **Total: 76 tests**

### Test Execution Time
- Unit Tests: ~15ms
- Integration Tests: ~250ms
- Total: ~265ms

## Debugging Tests

### Run with Verbose Output
```bash
npm run test:verbose
```

### Run Single Test File
```bash
mocha tests/unit/validation.test.js --reporter spec
```

### Debug Mode
```bash
node inspect ./node_modules/.bin/mocha tests/unit/validation.test.js
```

## Common Issues

### Tests Not Found
- Verify test files exist in `tests/unit/` and `tests/integration/`
- Check file naming: `*.test.js`

### Dependency Issues
```bash
npm install
npm audit fix --force
```

### Mocha Glob Pattern Issues
```bash
# Use explicit path instead
mocha tests/unit/validation.test.js tests/integration/auth.test.js
```

## Test Categories

### Unit Test Categories (46 tests)
1. **Email Validation (15 tests)**
   - Basic format validation
   - Detailed error checking
   - Edge cases

2. **Password Validation (11 tests)**
   - Length requirements
   - Character types
   - Special characters

3. **Username Validation (10 tests)**
   - Length validation
   - Character types
   - Edge cases

4. **Special Characters (4 tests)**
   - Detection methods
   - Character sets

5. **Password Strength (6 tests)**
   - Strength scoring
   - Scoring logic

### Integration Test Categories (30 tests)
1. **Login Endpoint (10 tests)**
   - Valid credentials
   - Authentication failures
   - Validation errors
   - Edge cases

2. **Signup Endpoint (10 tests)**
   - Registration success
   - Validation errors
   - Duplicate prevention
   - Edge cases

3. **Advanced Scenarios (10 tests)**
   - Security tests
   - Session management
   - Concurrent operations
   - Edge cases

## Manual Testing

### Start the Application
```bash
npm start
# App runs on http://localhost:3000
```

### Test Manually
1. **Signup Page** (http://localhost:3000/signup)
   - Create new account
   - Verify validation messages
   - Test password strength indicator

2. **Login Page** (http://localhost:3000/login)
   - Login with valid credentials
   - Test error messages
   - Test session management

### Test Scenarios
- Valid email format acceptance
- Invalid email format rejection
- Password length validation
- Username minimum length
- Form submission with missing fields
- Duplicate account detection
- Session persistence
- Logout functionality

## Performance Benchmarks

| Test Suite | Count | Duration |
|-----------|-------|----------|
| Unit Tests | 46 | ~15ms |
| Integration Tests | 30 | ~250ms |
| **Total** | **76** | **~265ms** |

## Continuous Integration

### Run via Jenkins
```bash
npm run test:unit
npm run test:integration
npm run test:verbose
```

### Expected Jenkins Build Time
- Build: ~3 minutes
- Tests: ~1 minute
- Total: ~4 minutes

---

For more information, see [README.md](README.md)

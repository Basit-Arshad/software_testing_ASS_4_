# Node.js Authentication App - Comprehensive Test Automation & CI/CD

## Project Overview

This project demonstrates a complete **Node.js Authentication Application** with built-in Login/Signup system, combined with comprehensive test automation using **Mocha** and **Chai**, and integrated into a **Jenkins CI/CD Pipeline** for continuous integration and deployment.

### Purpose

The application serves as an educational project to showcase:
- RESTful API development with Express.js
- Authentication and session management
- Test automation with Mocha, Chai, and Supertest
- Page Object Model (POM) structure for Login and Signup pages
- Unit and integration testing strategies
- Jenkins pipeline automation for CI/CD

---

## Testing Purpose

### Why Automation is Implemented

1. **Quality Assurance**: Ensures all features work as expected
2. **Regression Testing**: Catches bugs early in development
3. **Continuous Integration**: Automated testing on every code change
4. **Reliability**: Validates edge cases and boundary conditions
5. **Security**: Tests against common vulnerabilities
6. **Maintainability**: Prevents broken deployments

---

## Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Backend** | Node.js | v18+ |
| **Framework** | Express.js | ^4.18.2 |
| **Testing Framework** | Mocha | ^10.2.0 |
| **Assertion Library** | Chai | ^4.3.7 |
| **API Testing** | Supertest | ^6.3.3 |
| **Test Pattern** | Page Object Model (POM) structure | - |
| **CI/CD** | Jenkins | Latest |
| **Session Management** | Express-session | ^1.17.3 |
| **PDF Report Generation** | PDFKit | ^0.18.0 |

---

## Project Structure

```
node-auth-app/
├── src/
│   ├── app.js                  # Main Express application
│   ├── validators.js           # Validation logic module
│   ├── reportGenerator.js      # JSON/HTML test report data
│   └── pdfReportGenerator.js   # PDF test report generation
├── public/
│   ├── login.html            # Login page UI
│   ├── signup.html           # Signup page UI
├── tests/
│   ├── unit/
│   │   ├── validation.test.js  # Unit tests for validators
│   ├── integration/
│   │   ├── auth.test.js        # Integration tests for API
│   ├── pages/
│   │   ├── LoginPage.js        # Page Object Model - Login
│   │   ├── SignupPage.js       # Page Object Model - Signup
│   └── utils/
│       └── testHelpers.js      # Test utilities & helpers
├── package.json               # Dependencies & scripts
├── README.md                  # This file
└── Jenkinsfile               # Jenkins pipeline definition
```

---

## Installation & Setup

### Prerequisites
- Node.js v18 or higher
- npm (comes with Node.js)
- Jenkins (for CI/CD)
- Git

### Step 1: Clone/Download Repository
```bash
cd node-auth-app
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Verify Installation
```bash
npm list
```

---

## Running the Application

### Start Development Server
```bash
npm start
```

The application will run on **http://localhost:3000**

### Test the Application Locally
1. Navigate to http://localhost:3000
2. Click "Login" or "Signup"
3. Test the authentication flow:
   - **Signup**: Create new account
   - **Login**: Sign in with credentials

---

## Test Automation

### Test Structure

```
tests/
├── unit/              # Unit tests (validators)
├── integration/       # API integration tests
├── pages/             # Page Object Models
└── utils/             # Test helpers & utilities
```

### Page Object Model (POM)

**What is POM?**
- Encapsulates UI elements as objects
- Improves test maintainability
- Reduces code duplication
- Makes tests more readable

**Implemented Pages:**
1. **LoginPage.js**
   - Element locators for email, password, buttons
   - Actions: enterEmail(), enterPassword(), submitForm()
   - Validations: getErrorMessage(), isErrorVisible()

2. **SignupPage.js**
   - Element locators for all signup fields
   - Actions: enterUsername(), enterEmail(), enterPassword()
   - Validations: getUsernameError(), getEmailError()

**Current automation note:** The POM classes are implemented for scalable UI automation. The currently executed integration suite uses Supertest to test API behavior directly.

---

## Test Summary Table

| Test Type | Count | Status |
|-----------|-------|--------|
| **Unit Tests** | 46 | ✓ Pass |
| **Integration Tests** | 30 | ✓ Pass |
| **Total** | **76** | **✓ Pass** |

### Test Categories

#### Unit Tests (46 tests)
- Email Validation (15 tests)
  - Valid formats, missing @, missing domain, empty email, etc.
- Password Validation (11 tests)
  - Length requirements, special characters, edge cases
- Username Validation (10 tests)
  - Length requirements, alphanumeric, special characters
- Special Characters Detection (4 tests)
- Password Strength Checking (6 tests)

#### Integration Tests (30 tests)
- **Login Endpoint (10 tests)**
  - Valid credentials ✓
  - Wrong password ✗
  - Non-existent user ✗
  - Empty fields ✗
  - Invalid email format ✗
  - Rapid attempts handling
  - Special characters in password
  - Case sensitivity
  - Email without @ symbol

- **Signup Endpoint (10 tests)**
  - Valid registration
  - Missing fields validation
  - Short username/password
  - Invalid email format
  - Password mismatch
  - Duplicate email prevention
  - Numeric usernames
  - Special characters in password
  - Boundary testing (3-char username)

- **Advanced Scenarios (10 tests)**
  - Multiple concurrent registrations
  - Maximum length inputs handling
  - Whitespace in inputs
  - SQL Injection prevention
  - XSS Attack prevention
  - Unicode character handling
  - Session creation verification
  - Unauthenticated access rejection
  - Logout functionality
  - Concurrent operations safety

---

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Unit Tests Only
```bash
npm run test:unit
```

### Run Integration Tests Only
```bash
npm run test:integration
```

### Run Tests with Verbose Output
```bash
npm run test:verbose
```

### Expected Output
```
✓ All tests passed
✓ 76 passing
```

---

## Jenkins Pipeline Explanation

### Pipeline Stages

#### Stage 1: Checkout Code
```groovy
stage('Checkout Code') {
  steps {
    checkout scm
  }
}
```
- Pulls latest code from repository

#### Stage 2: Install Dependencies
```groovy
stage('Install Dependencies') {
  steps {
    sh 'npm install --save-dev'
  }
}
```
- Installs all npm packages

#### Stage 3: Code Quality Analysis
```groovy
stage('Code Quality Analysis') {
  steps {
    sh 'ls -la src/ && ls -la tests/'
  }
}
```
- Verifies important source and test folders exist in the build workspace

#### Stage 4: Run Unit Tests
```groovy
stage('Run Unit Tests') {
  steps {
    sh 'npm run test:unit'
  }
}
```

#### Stage 5: Run Integration Tests
```groovy
stage('Run Integration Tests') {
  steps {
    sh 'npm run test:integration'
  }
}
```

#### Stage 6: Generate Test Reports
```groovy
stage('Generate Test Reports') {
  steps {
    sh 'npm test'
  }
}
```
- Runs the complete test suite and generates `test-results.json`

#### Stage 7: Archive Artifacts
```groovy
stage('Archive Artifacts') {
  steps {
    archiveArtifacts artifacts: 'test-results.json,package.json',
                     allowEmptyArchive: true
  }
}
```
- Saves the generated test result file and package metadata in Jenkins

### Post-Build Actions

**On Success:**
- Archive artifacts
- Send success notification (optional email)

**On Failure:**
- Send failure notification
- Archive logs for debugging
- Halt deployment

**Always/Cleanup:**
- Runs cleanup actions such as workspace cleaning

---

## Jenkins Setup Instructions

### 1. Start Jenkins
```bash
java -jar jenkins.war
```
Access: http://localhost:8080

### 2. Initial Configuration
- Unlock Jenkins (paste admin password from terminal)
- Install suggested plugins
- Create admin user

### 3. Install Required Plugins
- NodeJS Plugin
- HTML Publisher Plugin
- Git Plugin (usually pre-installed)

### 4. Configure Node.js
1. Go to Manage Jenkins → Tools → NodeJS
2. Add Node.js v18.x
3. Enable automatic installation

### 5. Create Pipeline Job
1. Click "New Item"
2. Select "Pipeline"
3. Configure Git Repository
4. Define Jenkinsfile (provided in repo)
5. Save & Build

---

## Local Test Execution Results

### Sample Output
```
$ npm test

  Unit Tests: Validation Logic
    Email Validation
      ✓ Should validate correctly formatted email
      ✓ Should reject email without @ symbol
      ✓ Should reject empty email
      ... (46 total unit tests)

  Integration Tests: Authentication API
    POST /api/login
      ✓ Should login with valid credentials
      ✓ Should reject wrong password
      ✓ Should reject non-existent user
      ... (30 total integration tests)

  76 passing
```

---

## Features Tested

### Authentication Features
✓ User Registration (Signup)
✓ User Login
✓ Session Management
✓ Error Handling

### Validation Testing
✓ Email Format Validation
✓ Password Strength Validation
✓ Username Length Validation
✓ Required Field Validation
✓ Special Character Handling

### Security Testing
✓ SQL Injection attempt handling
✓ XSS input handling without application crash
✓ Session Security
✓ Duplicate email prevention

### Performance Testing
✓ Concurrent User Handling
✓ Rapid Request Handling
✓ Large Input Handling

---

## Submission Details

### Repository URL
```
https://github.com/[your-username]/node-auth-app
```

### Video Demonstration
- **Duration**: 2-3 minutes (strict)
- **Content**:
  1. Introduction & Objective
  2. Application Overview
  3. Test Architecture & POM
  4. Local Test Execution
  5. Jenkins Pipeline Execution
  6. Key Learnings

### Required Screenshots
- ✓ All tests passing (local)
- ✓ Jenkins successful build
- ✓ Jenkins test report
- ✓ Application running on localhost:3000
- ✓ Login page screenshot
- ✓ Signup page screenshot

Recommended screenshot folder:
```
screenshots/
├── local-tests-passing.png
├── jenkins-successful-build.png
├── jenkins-test-report.png
├── app-homepage.png
├── login-page.png
└── signup-page.png
```

---

## Author Information

**Name:** [Your Name]
**Student ID:** [Your Student ID]
**Submission Date:** April 15, 2026
**Course:** QA Test Automation & CI/CD

---

## Grading Rubric

| Section | Points | Criteria |
|---------|--------|----------|
| Setup | 10 | Application runs correctly |
| Testing | 40 | POM structure, unit tests, integration tests, and meaningful coverage |
| Jenkins | 30 | Pipeline configuration and successful execution |
| Video | 10 | Clear narration and complete 2-3 minute demonstration |
| Documentation | 10 | Professional README with project, tests, Jenkins, screenshots, and author details |
| **Total** | **100** | Complete assignment submission |

---

## Implementation Notes

- The project currently uses an in-memory `Map` for demo user storage, so data resets when the server restarts.
- Passwords are stored directly in the demo implementation. For production, bcrypt hashing should be added before storing passwords.
- Page Object Model classes are present for Login and Signup pages. Current integration tests validate API behavior with Supertest.
- Jenkins archives `test-results.json`; HTML Publisher support can be added if HTML report publishing is required by the Jenkins job.

---

## Troubleshooting

### Tests Not Running
```bash
# Ensure dependencies are installed
npm install

# Check Node version
node --version  # Should be v18+

# Run with verbose output
npm run test:verbose
```

### Jenkins Build Failures
1. Check Jenkins logs: `/var/log/jenkins/`
2. Verify Node.js is configured in Jenkins
3. Check Git credentials
4. Ensure test scripts are in package.json

### Application Not Starting
```bash
# Kill existing process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID [PID] /F

# Mac/Linux:
lsof -i :3000
kill -9 [PID]
```

---

## References

- [Express.js Documentation](https://expressjs.com/)
- [Mocha Testing Framework](https://mochajs.org/)
- [Chai Assertion Library](https://www.chaijs.com/)
- [Jenkins Pipeline Documentation](https://www.jenkins.io/doc/book/pipeline/)
- [Page Object Model Best Practices](https://www.selenium.dev/documentation/en/guidelines_and_recommendations/page_object_models/)

---

## License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Last Updated:** April 15, 2026  
**Status:** ✓ Complete & Tested  
**Version:** 1.0.0


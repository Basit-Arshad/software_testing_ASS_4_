# Jenkins Configuration Guide

## Prerequisites

Before starting, ensure you have:
- Jenkins installed (version 2.387+)
- Java JDK 11 or higher
- Git installed
- Node.js v18+ available

## Step-by-Step Setup

### 1. Start Jenkins

#### Windows
```bash
cd C:\Jenkins
java -jar jenkins.war --httpPort=8080
```

#### Mac/Linux
```bash
brew services start jenkins-lts
# or
java -jar jenkins.war --httpPort=8080
```

Access Jenkins at: **http://localhost:8080**

### 2. Initial Configuration

1. **Unlock Jenkins**
   - Copy admin password from console or `/var/lib/jenkins/secrets/initialAd minPassword`
   - Paste in browser

2. **Install Suggested Plugins**
   - Click "Install suggested plugins"
   - Wait for installation (5-10 minutes)

3. **Create Admin User**
   - Username: `admin`
   - Password: Choose a strong password
   - Full Name: `Administrator`
   - Email: Your email

### 3. Install Required Plugins

Go to **Manage Jenkins → Plugin Manager → Available**

Search and install:
1. **NodeJS Plugin**
   - Search: `NodeJS`
   - Click "Install without restart"

2. **HTML Publisher Plugin**
   - Search: `HTML Publisher`
   - Click "Install without restart"

3. **Git Plugin** (usually pre-installed)
   - Verify it's installed
   - Version 4.0+ recommended

4. **Pipeline Plugin** (if using Declarative Pipeline)
   - Search: `Pipeline`
   - Install the main Pipeline plugin

### 4. Configure Node.js

1. Go to **Manage Jenkins → Tools → NodeJS Installations**

2. Click **Add NodeJS**
   - Name: `Node18`
   - Version: Select `v18.x.x` from dropdown
   - Check "Install automatically"
   - Save

3. Verify Configuration
   - Go to **System Configuration**
   - Scroll to NodeJS
   - Should show `Node18` configured

### 5. Create Pipeline Job

#### Option A: Freestyle Job (Simple)

1. Click **New Item**
2. Enter name: `node-auth-app-build`
3. Select: **Freestyle project**
4. Click **OK**

**Configure:**

- **Source Code Management**
  - Select: Git
  - Repository URL: `https://github.com/your-username/node-auth-app.git`
  - Branch: `*/main` or `*/master`

- **Build Triggers**
  - Check: "Poll SCM"
  - Schedule: `H/15 * * * *` (every 15 minutes)

- **Build Environment**
  - Check: "Provide Node & npm bin/ folder to PATH"
  - NodeJS installation: Select `Node18`

- **Build Steps**
  - Click: **Add build step → Execute shell** (Mac/Linux) or **Execute Windows batch command** (Windows)
  
  **Script:**
  ```bash
  npm install
  npm run test:unit
  npm run test:integration
  npm test
  ```

- **Post-build Actions**
  - Add: **Publish HTML Reports**
    - HTML directory: `.`
    - Index pages: `test-results.json`
    - Report title: `Test Report`

#### Option B: Pipeline Job (Recommended)

1. Click **New Item**
2. Enter name: `node-auth-app-pipeline`
3. Select: **Pipeline**
4. Click **OK**

**Configure:**

- **Pipeline**
  - Definition: "Pipeline script from SCM"
  - SCM: Git
  - Repository URL: `https://github.com/your-username/node-auth-app.git`
  - Branch: `*/main`
  - Script Path: `Jenkinsfile`

- Click **Save**

### 6. GitHub Integration (Optional)

**Add GitHub Credentials:**

1. Go to **Manage Jenkins → Manage Credentials**
2. Click **System**
3. Click **Global credentials**
4. Click **Add Credentials**
   - Kind: "Username with password"
   - Username: `your-github-username`
   - Password: Your GitHub personal access token
   - ID: `github-credentials`
   - Click **OK**

**Configure Job:**

- In job configuration, under SCM:
  - Credentials: Select `github-credentials`
  - Save

### 7. Email Notifications (Optional)

1. Go to **Manage Jenkins → System Configuration**
2. Scroll to **Email Notification** section
3. Configure:
   - SMTP server: `smtp.gmail.com`
   - SMTP port: `587`
   - Enable TLS: ✓
   - Email address: Your email
   - Password: Your app-specific password (not main password)

4. In job configuration, add **Post-build Action**:
   - Select: **Email notification**
   - Recipients: `your-email@example.com`

### 8. Test Configuration

1. Open your pipeline/freestyle job
2. Click **Build Now**
3. Check **Console Output** for:
   - ✓ Dependencies installed
   - ✓ Unit tests running
   - ✓ Integration tests running
   - ✓ All tests passing

### 9. View Reports

1. After successful build, click **Build**
2. Look for **Test Report** link
3. Click to view test results

## Troubleshooting

### Node.js Not Found
- Verify NodeJS plugin installed
- Check NodeJS tool configured (Manage Jenkins → Tools)
- Restart Jenkins

### Build Fails with npm: command not found
- Check Node.js installation in build environment
- Verify "Provide Node & npm bin/ folder to PATH" enabled

### Tests Timeout
- Increase timeout in pipeline: `timeout(time: 30, unit: 'MINUTES')`
- Check network connectivity
- Verify test dependencies installed

### Git Clone Fails
- Verify GitHub credentials are correct
- Check repository URL is accessible
- Ensure SSH keys configured (if using SSH)

### HTML Report Not Generated
- Verify test-results.json is created
- Check report directory path is correct
- Ensure HTML Publisher plugin installed

## Build Pipeline Overview

```
┌─────────────────────────┐
│  Trigger (Poll SCM)     │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Checkout Code          │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Install Dependencies   │
│  (npm install)          │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Run Unit Tests         │
│  (npm run test:unit)    │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Run Integration Tests  │
│  (npm run test:int)     │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Generate Reports       │
│  (test results)         │
└────────┬────────────────┘
         │
    ┌────┴────┐
    │          │
    ▼          ▼
┌───────┐  ┌────────┐
│SUCCESS│  │ FAILURE│
└───────┘  └────────┘
```

## Performance Optimization

### Parallel Test Execution
```groovy
parallel(
  'Unit Tests': {
    stage('Unit') {
      sh 'npm run test:unit'
    }
  },
  'Integration': {
    stage('Integration') {
      sh 'npm run test:integration'
    }
  }
)
```

### Caching Dependencies
```groovy
environment {
  npm_config_cache = "${WORKSPACE}/.npm"
}
```

## Jenkins Dashboard

After configuration, your dashboard shows:
- Job status (✓ success, ✗ failure)
- Build history
- Test reports
- Build logs
- Execution time

---

For more details, see [README.md](README.md)

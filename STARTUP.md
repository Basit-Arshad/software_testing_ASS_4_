# Application Startup Guide

## System Requirements

- **Operating System**: Windows, Mac, or Linux
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **RAM**: Minimum 512MB
- **Disk Space**: Minimum 500MB
- **Port Requirements**: 3000 (app), 8080 (Jenkins - optional)

## Installation Steps

### 1. Verify Node.js Installation

```bash
node --version   # Should show v18.x.x or higher
npm --version    # Should show v9.x.x or higher
```

If not installed, download from: https://nodejs.org/

### 2. Install Dependencies

```bash
cd /path/to/node-auth-app
npm install
```

Expected output:
```
added 185 packages in 8s
```

### 3. Verify Installation

```bash
npm list express
npm list mocha
npm list chai
```

Should show all packages installed successfully.

## Starting the Application

### Development Mode

```bash
npm start
```

Output:
```
✓ Server running on http://localhost:3000
```

### With Auto-Reload (requires nodemon)

```bash
npm run dev
```

The server will automatically restart when files change.

## Testing the Application

### Run All Tests

```bash
npm test
```

### Run Only Unit Tests

```bash
npm run test:unit
```

### Run Only Integration Tests

```bash
npm run test:integration
```

### Run Tests with Verbose Output

```bash
npm run test:verbose
```

## Accessing the Application

### Local Access

1. **Home Page**: http://localhost:3000/
2. **Login Page**: http://localhost:3000/login
3. **Signup Page**: http://localhost:3000/signup

### Features to Test

#### Signup Page
1. Enter valid username (min 3 characters)
2. Enter valid email (format: user@domain.com)
3. Enter password (min 6 characters)
4. Watch password strength meter update
5. Confirm password matches
6. Click "Sign Up"
7. Should see success message

#### Login Page
1. Enter registered email
2. Enter correct password
3. Click "Login"
4. Should see success message

#### Error Testing
1. Try signup with short username
2. Try signup with invalid email
3. Try signup with short password
4. Try login with wrong password
5. Try login with non-existent email
6. Try form submission with empty fields

## API Endpoints (for testing with tools like Postman)

### Authentication Endpoints

**POST /api/signup**
```json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "Password123",
  "confirmPassword": "Password123"
}
```

**POST /api/login**
```json
{
  "email": "test@example.com",
  "password": "Password123"
}
```

**GET /api/dashboard**
- Requires valid session
- Returns user info if authenticated

**POST /api/logout**
- Clears session
- Returns success message

## Stopping the Application

- **Local Terminal**: Press `Ctrl + C`
- **Kill Process**:
  - Windows: `netstat -ano | findstr :3000` then `taskkill /PID [PID] /F`
  - Mac/Linux: `lsof -i :3000` then `kill -9 [PID]`

## Troubleshooting

### Port 3000 Already in Use

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID [PID] /F

# Mac/Linux
lsof -i :3000
kill -9 [PID]
```

### npm: command not found

- Reinstall Node.js from https://nodejs.org/
- Verify PATH includes Node.js bin directory

### Tests Failing

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm test
```

### Application Not Starting

```bash
# Check for syntax errors
node -c src/app.js

# Run with debug output
DEBUG=* npm start

# Check node version
node --version
```

## Development Workflows

### Initial Setup
```bash
git clone [repository-url]
cd node-auth-app
npm install
npm start
# App runs on http://localhost:3000
```

### Daily Development
```bash
npm run dev              # Start with auto-reload
# In another terminal:
npm run test:unit       # Run unit tests
npm run test:integration # Run integration tests
```

### Before Commit
```bash
npm test                # Run full test suite
npm run test:verbose    # Verify all tests pass
```

### Deployment
```bash
npm install --production
npm start               # Start production server
```

## Database (Future Enhancement)

Currently uses in-memory storage. To integrate database:

1. Install database client:
   ```bash
   npm install mysql2
   # or
   npm install mongodb
   ```

2. Update `src/app.js` to use database

3. Update tests accordingly

## Configuration

### Environment Variables

Create `.env` file in root directory:

```
NODE_ENV=development
PORT=3000
SESSION_SECRET=your-secret-key
```

### Load Environment Variables

Modify `src/app.js`:
```javascript
require('dotenv').config();
const PORT = process.env.PORT || 3000;
```

Install dotenv:
```bash
npm install dotenv
```

## Performance Monitoring

### Request Logging

Enable request logging in `src/app.js`:

```javascript
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});
```

### Response Times

Check response times:
```bash
curl -w "Response time: %{time_total}s\n" http://localhost:3000/login
```

## Production Deployment

### Using PM2 (Process Manager)

```bash
npm install -g pm2
pm2 start src/app.js --name "node-auth-app"
pm2 logs
pm2 stop node-auth-app
```

### Using Docker

Create `Dockerfile`:
```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t node-auth-app .
docker run -p 3000:3000 node-auth-app
```

## Security Considerations

### Current Implementation
- Basic password validation
- Session management enabled
- Input validation on all endpoints

### Recommended Enhancements
1. Add password hashing (bcryptjs)
2. Implement HTTPS
3. Add rate limiting
4. Implement CSRF protection
5. Add security headers
6. Database encryption

### Example: Add Password Hashing

```javascript
const bcrypt = require('bcryptjs');

// Hash password
const hashedPassword = await bcrypt.hash(password, 10);

// Verify password
const isValid = await bcrypt.compare(enteredPassword, hashedPassword);
```

## Monitoring & Logging

### Enable Detailed Logging

Add to `src/app.js`:

```javascript
// Logging middleware
app.use((req, res, next) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    console.log(`${req.method} ${req.path} - ${res.statusCode} - ${duration}ms`);
  });
  next();
});
```

### Error Logging

```javascript
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ success: false, message: 'Server error' });
});
```

---

For more information, see:
- [README.md](README.md) - Project overview
- [TESTING.md](TESTING.md) - Testing guide
- [JENKINS_SETUP.md](JENKINS_SETUP.md) - Jenkins configuration

const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const path = require('path');
const { validateEmail, validatePassword, validateUsername } = require('./validators');
const { generateTestReport, generateHTMLReport } = require('./reportGenerator');
const { generatePDFReport } = require('./pdfReportGenerator');

const app = express();
const PORT = 3000;

// In-memory user database (for demo purposes)
const users = new Map();

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use(session({
  secret: 'secret-key',
  resave: false,
  saveUninitialized: true
}));

// Set view engine
app.set('view engine', 'html');
app.set('views', path.join(__dirname, '../public'));
app.engine('html', (filepath, options, callback) => {
  const fs = require('fs');
  fs.readFile(filepath, (err, content) => {
    if (err) return callback(err);
    return callback(null, content.toString());
  });
});

// Routes
app.get('/', (req, res) => {
  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Authentication App</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .container {
          text-align: center;
          background: white;
          padding: 60px 40px;
          border-radius: 15px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          max-width: 500px;
          width: 90%;
        }
        
        h1 {
          color: #333;
          font-size: 2.5rem;
          margin-bottom: 15px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        p {
          color: #666;
          font-size: 1.1rem;
          margin-bottom: 40px;
          line-height: 1.6;
        }
        
        .features {
          text-align: left;
          background: #f8f9fa;
          padding: 25px;
          border-radius: 10px;
          margin: 30px 0;
          border-left: 4px solid #667eea;
        }
        
        .features h3 {
          color: #333;
          margin-bottom: 15px;
          font-size: 1.2rem;
        }
        
        .features ul {
          list-style: none;
          color: #555;
        }
        
        .features li {
          padding: 8px 0;
          display: flex;
          align-items: center;
        }
        
        .features li:before {
          content: "✓";
          color: #667eea;
          font-weight: bold;
          margin-right: 10px;
          font-size: 1.2rem;
        }
        
        .button-group {
          display: flex;
          gap: 15px;
          margin-top: 30px;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .btn {
          padding: 14px 35px;
          font-size: 1rem;
          font-weight: 600;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
        }
        
        .btn-login {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        
        .btn-login:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }
        
        .btn-signup {
          background: white;
          color: #667eea;
          border: 2px solid #667eea;
        }
        
        .btn-signup:hover {
          background: #f0f4ff;
          transform: translateY(-2px);
        }
        
        .btn-report {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          color: white;
        }
        
        .btn-report:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(245, 87, 108, 0.4);
        }
        
        .btn-pdf {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          color: white;
        }
        
        .btn-pdf:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(79, 172, 254, 0.4);
        }
        
        .footer {
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #eee;
          color: #999;
          font-size: 0.9rem;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🔐 Authentication App</h1>
        <p>Secure authentication system with user registration and login</p>
        
        <div class="features">
          <h3>Features:</h3>
          <ul>
            <li>User Registration & Login</li>
            <li>Email & Password Validation</li>
            <li>Session Management</li>
            <li>Secure Authentication</li>
            <li>Real-time Validation Feedback</li>
          </ul>
        </div>
        
        <div class="button-group">
          <a href="/login" class="btn btn-login">🔑 Login</a>
          <a href="/signup" class="btn btn-signup">📝 Sign Up</a>
          <a href="/reports" class="btn btn-report">📊 Test Report</a>
          <a href="/api/report/pdf" class="btn btn-pdf" download="test-report.pdf">📥 Download PDF</a>
        </div>
        
        <div class="footer">
          <p>© 2026 Authentication System | All rights reserved</p>
        </div>
      </div>
    </body>
    </html>
  `;
  res.send(html);
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/login.html'));
});

app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/signup.html'));
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email and password are required' 
    });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Invalid email format' 
    });
  }

  // Check user exists
  const user = users.get(email);
  if (!user) {
    return res.status(401).json({ 
      success: false, 
      message: 'User does not exist' 
    });
  }

  // Check password
  if (user.password !== password) {
    return res.status(401).json({ 
      success: false, 
      message: 'Invalid password' 
    });
  }

  // Login successful
  req.session.user = { email, username: user.username };
  return res.status(200).json({ 
    success: true, 
    message: 'Login successful',
    user: { email, username: user.username }
  });
});

app.post('/api/signup', (req, res) => {
  const { username, email, password, confirmPassword } = req.body;

  // Validation - required fields
  if (!username || !email || !password || !confirmPassword) {
    return res.status(400).json({ 
      success: false, 
      message: 'All fields are required' 
    });
  }

  // Username validation
  if (!validateUsername(username)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Username must be at least 3 characters' 
    });
  }

  // Email validation
  if (!validateEmail(email)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Invalid email format' 
    });
  }

  // Password validation
  if (!validatePassword(password)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Password must be at least 6 characters' 
    });
  }

  // Check if passwords match
  if (password !== confirmPassword) {
    return res.status(400).json({ 
      success: false, 
      message: 'Passwords do not match' 
    });
  }

  // Check if user already exists
  if (users.has(email)) {
    return res.status(409).json({ 
      success: false, 
      message: 'Email already registered' 
    });
  }

  // Register user
  users.set(email, { username, password });
  req.session.user = { email, username };

  return res.status(201).json({ 
    success: true, 
    message: 'Signup successful',
    user: { email, username }
  });
});

app.get('/api/dashboard', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ 
      success: false, 
      message: 'Not authenticated' 
    });
  }
  return res.status(200).json({ 
    success: true, 
    user: req.session.user 
  });
});

app.post('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ 
        success: false, 
        message: 'Logout failed' 
      });
    }
    return res.status(200).json({ 
      success: true, 
      message: 'Logout successful' 
    });
  });
});

// Report Routes
app.get('/reports', (req, res) => {
  const reportData = generateTestReport();
  const htmlReport = generateHTMLReport(reportData);
  res.send(htmlReport);
});

app.get('/api/report/json', (req, res) => {
  const reportData = generateTestReport();
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', 'attachment; filename=test-report.json');
  res.json(reportData);
});

app.get('/api/report/pdf', (req, res) => {
  try {
    const pdfDoc = generatePDFReport();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=test-report.pdf');
    pdfDoc.pipe(res);
    pdfDoc.end();
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'PDF generation failed',
      error: error.message
    });
  }
});

// Start server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`✓ Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;

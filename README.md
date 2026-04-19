# 🏦 Kodbank - Secure Banking Demo

A full-stack secure banking web application demonstrating modern authentication practices, secure password handling, and beautiful glassmorphism UI. Built with **Node.js**, **Express**, **MySQL**, and modern web technologies.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=json-web-tokens&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Database Configuration](#database-configuration)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Security Architecture](#security-architecture)
- [API Endpoints](#api-endpoints)
- [Frontend Features](#frontend-features)
- [Usage Guide](#usage-guide)
- [Production Hardening](#production-hardening)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## Overview

Kodbank is an educational banking application that demonstrates secure authentication patterns and best practices for handling sensitive financial data. It's designed for learning about:

- ✅ Secure user authentication and authorization
- ✅ Password hashing and verification with bcrypt
- ✅ JWT-based token authentication
- ✅ HTTP-only cookie storage
- ✅ Protected API routes
- ✅ Modern UI/UX patterns (glassmorphism)

**⚠️ Note:** This is a **demonstration project** for educational purposes. It should not be used in production without additional security hardening.

---

## Features

### 🔐 Security Features

- **User Registration** with validation and unique username/email constraints
- **Secure Password Hashing** using bcrypt (10-round salt)
- **JWT Authentication** with configurable expiry
- **HTTP-Only Cookies** preventing XSS token theft
- **Protected Routes** with middleware-based access control
- **Token Validation** with expiry checking
- **Password Verification** using bcrypt.compare
- **Role-Based Access** (Customer role management)

### 💰 Banking Features

- **Account Registration** with initial balance
- **Login/Logout** functionality
- **Balance Retrieval** with real-time display
- **User Profile Management** (UID, username, email, phone)
- **Session Management** with token expiry

### 🎨 UI/UX Features

- **Glassmorphism Design** with frosted glass effects
- **Responsive Layout** optimized for desktop and mobile
- **Smooth Animations** for balance display
- **Canvas Confetti** celebration on successful transactions
- **Error/Success Feedback** with inline status chips
- **Modern Color Palette** with gradients

---

## Tech Stack

### Backend

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Runtime** | Node.js 14+ | JavaScript runtime environment |
| **Framework** | Express.js | Web application framework |
| **Database** | MySQL / Aiven | Relational database |
| **Authentication** | JWT | Token-based authentication |
| **Password Security** | bcrypt | Password hashing and verification |
| **Environment** | dotenv | Configuration management |

### Frontend

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Markup** | HTML5 | Page structure |
| **Styling** | CSS3 | Modern glassmorphism design |
| **Interactivity** | JavaScript (Vanilla) | Client-side logic |
| **Animation** | Canvas API | Confetti effect |

### Database Structure

```
KodUser (Users Table)
├── uid (Primary Key)
├── username (Unique)
├── email
├── password (Hashed)
├── balance
├── phone
└── role

UserToken (Sessions Table)
├── tid (Primary Key)
├── token
├── uid (Foreign Key)
└── expiry
```

---

## Prerequisites

Before you begin, ensure you have the following:

### Required

| Requirement | Version | Installation |
|------------|---------|---------------|
| **Node.js** | 14.0+ | [nodejs.org](https://nodejs.org/) |
| **npm** | 6.0+ | Comes with Node.js |
| **MySQL** | 5.7+ | [mysql.com](https://www.mysql.com/) or [Aiven](https://aiven.io/) |
| **Git** | Latest | [git-scm.com](https://git-scm.com/) |

### Recommended

- **MySQL Workbench** or **TablePlus** for database management
- **Postman** or **Insomnia** for API testing
- **VS Code** with extensions: REST Client, MySQL, Prettier

### Installation Check

```bash
# Verify Node.js
node --version    # Should be v14.0.0 or higher

# Verify npm
npm --version     # Should be 6.0.0 or higher

# Verify MySQL (if installed locally)
mysql --version
```

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sreddy08840/kodnestbank.git
cd kodnestbank
```

### 2. Install Dependencies

```bash
npm install
```

This installs:
- express
- mysql2
- bcrypt
- jsonwebtoken
- dotenv
- And other required packages

### 3. Configure Database

See [Database Configuration](#database-configuration) section below.

### 4. Set Environment Variables

See [Environment Variables](#environment-variables) section below.

### 5. Start the Application

```bash
# Development mode with auto-restart
npm run dev

# Or standard start
npm start
```

Expected output:
```
Server running on http://localhost:4000
Database connected successfully
```

### 6. Access the Application

Open your browser and navigate to:

| Route | Purpose |
|-------|---------|
| `http://localhost:4000/register` | User registration |
| `http://localhost:4000/login` | User login |
| `http://localhost:4000/userdashboard` | Protected dashboard |

---

## Database Configuration

### Option 1: Local MySQL Setup

#### Create Database

```bash
# Connect to MySQL
mysql -u root -p

# Create database
CREATE DATABASE kodbank;
USE kodbank;
```

#### Create Tables

Copy and paste the following SQL script:

```sql
-- Users Table
CREATE TABLE KodUser (
  uid        VARCHAR(50)    PRIMARY KEY,
  username   VARCHAR(50)    NOT NULL UNIQUE,
  email      VARCHAR(120)   NOT NULL,
  password   VARCHAR(255)   NOT NULL,
  balance    DECIMAL(15,2)  NOT NULL DEFAULT 100000.00,
  phone      VARCHAR(30)    NOT NULL,
  role       VARCHAR(20)    NOT NULL,
  created_at TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT chk_role CHECK (role IN ('Customer'))
);

-- Sessions/Tokens Table
CREATE TABLE UserToken (
  tid     BIGINT AUTO_INCREMENT PRIMARY KEY,
  token   VARCHAR(512)  NOT NULL,
  uid     VARCHAR(50)   NOT NULL,
  expiry  DATETIME      NOT NULL,
  created_at TIMESTAMP  DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_token_user
    FOREIGN KEY (uid) REFERENCES KodUser(uid)
      ON DELETE CASCADE,
  INDEX idx_uid (uid),
  INDEX idx_expiry (expiry)
);

-- Create indexes for performance
CREATE INDEX idx_username ON KodUser(username);
CREATE INDEX idx_email ON KodUser(email);
```

#### Verify Tables

```sql
SHOW TABLES;
DESCRIBE KodUser;
DESCRIBE UserToken;
```

### Option 2: Aiven MySQL Setup

1. **Create Aiven Account** and MySQL service at [aiven.io](https://aiven.io/)

2. **Get Connection Details:**
   - Host: Your Aiven host (e.g., `mysql-xxx.c.aivencloud.com`)
   - Port: Usually 3306
   - Username: Your Aiven user
   - Password: Your Aiven password
   - Database: Create or use existing database

3. **Connect and Create Tables:**

   ```bash
   # Connect to Aiven MySQL
   mysql -h <your-aiven-host> -P 3306 -u avnadmin -p
   
   # Create database
   CREATE DATABASE kodbank;
   USE kodbank;
   
   # Run the SQL script above
   ```

4. **Update .env** with Aiven credentials and set `DB_SSL=true`

### Option 3: Docker MySQL Setup

```bash
# Run MySQL in Docker
docker run --name kodbank-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=kodbank \
  -p 3306:3306 \
  -d mysql:latest

# Connect and create tables
mysql -h 127.0.0.1 -u root -p
# Use the SQL script above
```

---

## Environment Variables

### Create .env File

Create a `.env` file in the project root:

```bash
# Server Configuration
PORT=4000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=kodbank

# For Aiven MySQL, set to true (requires SSL)
DB_SSL=false

# JWT Configuration
JWT_SECRET=your_super_secret_key_min_32_characters_long_for_security
JWT_EXPIRY=1h

# Cookie Configuration
COOKIE_SECURE=false      # Set to true in production with HTTPS
COOKIE_NAME=kodbank_token
COOKIE_MAX_AGE=3600000   # 1 hour in milliseconds

# Logging
LOG_LEVEL=info
```

### Configuration Details

| Variable | Purpose | Example | Notes |
|----------|---------|---------|-------|
| `PORT` | Server port | `4000` | Change if port is in use |
| `DB_HOST` | Database host | `localhost` or Aiven host | |
| `DB_USER` | Database user | `root` | Create separate user for production |
| `DB_PASSWORD` | Database password | Your password | Use strong password in production |
| `DB_NAME` | Database name | `kodbank` | Must match created database |
| `DB_SSL` | Enable SSL for DB | `true` for Aiven | Required for cloud databases |
| `JWT_SECRET` | Token signing key | Random 32+ chars | **Change this!** Use `openssl rand -base64 32` |
| `JWT_EXPIRY` | Token validity | `1h` | Format: `1h`, `24h`, `7d` |
| `COOKIE_SECURE` | HTTPS-only cookies | `true` in prod | Set to `false` for development |

### Generate Strong JWT Secret

```bash
# On Linux/macOS
openssl rand -base64 32

# On Windows PowerShell
[Convert]::ToBase64String((1..32 | ForEach-Object { [byte](Get-Random -Maximum 256) }))
```

---

## Project Structure

```
kodnestbank/
├── server/                          # Backend Express server
│   ├── config/
│   │   └── db.js                   # Database connection & pool
│   ├── controllers/
│   │   ├── authController.js       # Registration, login, logout
│   │   └── userController.js       # User profile, balance
│   ├── middleware/
│   │   ├── authMiddleware.js       # JWT verification
│   │   └── errorHandler.js         # Error handling
│   ├── models/
│   │   ├── userModel.js            # User queries (CRUD)
│   │   └── tokenModel.js           # Token queries
│   ├── routes/
│   │   ├── authRoutes.js           # /api/auth routes
│   │   └── userRoutes.js           # /api/user routes
│   ├── app.js                      # Express app setup
│   └── server.js                   # Server entry point
│
├── client/                          # Frontend
│   ├── pages/
│   │   ├── register.html           # Registration form
│   │   ├── login.html              # Login form
│   │   └── dashboard.html          # Protected dashboard
│   ├── css/
│   │   └── styles.css              # Glassmorphism styling
│   └── js/
│       ├── register.js             # Registration logic
│       ├── login.js                # Login logic
│       ├── dashboard.js            # Dashboard logic
│       └── confetti.js             # Celebration animation
│
├── .env                            # Environment configuration
├── .env.example                    # Example env template
├── .gitignore                      # Git ignore rules
├── package.json                    # Dependencies
├── package-lock.json               # Dependency lock file
└── README.md                       # This file
```

---

## Security Architecture

### Authentication Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│ 1. USER REGISTRATION                                        │
├─────────────────────────────────────────────────────────────┤
│ User Data → Frontend Form → POST /api/auth/register        │
│                                    ↓                         │
│                    Backend: Hash Password (bcrypt)          │
│                    Insert into KodUser Table                │
│                    ↓                                         │
│              Redirect to Login → Success ✅                 │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ 2. USER LOGIN                                               │
├─────────────────────────────────────────────────────────────┤
│ Username + Password → POST /api/auth/login                 │
│                              ↓                               │
│              Verify Password (bcrypt.compare)               │
│              Create JWT Token with Claims                   │
│              Store Token in UserToken Table                 │
│              ↓                                               │
│       Set HTTP-Only Cookie (kodbank_token)                  │
│       ↓                                                     │
│   Redirect to Dashboard → Success ✅                        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ 3. PROTECTED ROUTE ACCESS                                   │
├─────────────────────────────────────────────────────────────┤
│ Browser Sends Request with Cookie                          │
│                  ↓                                           │
│    authMiddleware Extracts JWT from Cookie                  │
│                  ↓                                           │
│    Verify JWT Signature & Expiry                            │
│    Check Token Exists in UserToken Table                    │
│                  ↓                                           │
│    Valid? → Process Request → Return Data ✅                │
│    Invalid? → Redirect to Login ❌                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ 4. LOGOUT                                                   │
├─────────────────────────────────────────────────────────────┤
│ User Clicks Logout → POST /api/auth/logout                 │
│                              ↓                               │
│              Clear HTTP-Only Cookie                         │
│              Delete Token from UserToken Table              │
│              ↓                                               │
│         Redirect to Login → Success ✅                      │
└─────────────────────────────────────────────────────────────┘
```

### Key Security Measures

| Layer | Protection | Implementation |
|-------|-----------|-----------------|
| **Password** | Hashing | bcrypt with 10-round salt |
| **Token** | Signature | HS256 with JWT_SECRET |
| **Token Storage** | XSS Protection | HTTP-only cookies |
| **Token Expiry** | Session Limit | Configurable (default 1h) |
| **Route Protection** | Authorization | authMiddleware verification |
| **Database** | Access Control | Foreign key constraints |
| **Secrets** | Configuration | Environment variables |

---

## API Endpoints

### Authentication Routes

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "uid": "USR001",
  "username": "john_doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "password": "SecurePass123!",
  "role": "Customer"
}

Response: 201 Created
{
  "message": "User registered successfully",
  "user": { ... }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "SecurePass123!"
}

Response: 200 OK
Set-Cookie: kodbank_token=<JWT>; HttpOnly; SameSite=Strict
{
  "message": "Login successful",
  "user": { ... }
}
```

#### Logout User
```http
POST /api/auth/logout
Cookie: kodbank_token=<JWT>

Response: 200 OK
Set-Cookie: kodbank_token=; Max-Age=0
{
  "message": "Logout successful"
}
```

### User Routes

#### Get Balance
```http
GET /api/user/balance
Cookie: kodbank_token=<JWT>

Response: 200 OK
{
  "uid": "USR001",
  "username": "john_doe",
  "balance": 100000.00
}
```

#### Get User Profile
```http
GET /api/user/profile
Cookie: kodbank_token=<JWT>

Response: 200 OK
{
  "uid": "USR001",
  "username": "john_doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "balance": 100000.00,
  "role": "Customer"
}
```

---

## Frontend Features

### 1. Glassmorphism Design

Modern UI with:
- Frosted glass effect (backdrop blur)
- Semi-transparent backgrounds
- Soft shadows and gradients
- Smooth color transitions

### 2. Registration Page

- **Input Fields:**
  - UID (User ID)
  - Username (unique)
  - Email
  - Phone
  - Password
  - Role (Customer)
- **Validation:**
  - Required field checking
  - Email format validation
  - Password strength indicators
- **Feedback:**
  - Success messages
  - Error alerts
  - Loading states

### 3. Login Page

- **Input Fields:**
  - Username
  - Password
- **Security:**
  - Password field masking
  - Secure credential handling
- **Features:**
  - Remember me option
  - Forgot password link (expandable)
  - Account creation link

### 4. Dashboard Page

- **Protected Route:**
  - Requires valid JWT cookie
  - Redirects to login if unauthorized
- **Features:**
  - Welcome message with username
  - "Check Balance" button
  - Real-time balance display
  - Logout button
- **Animations:**
  - Balance scale & fade-in effect
  - Confetti celebration on success
  - Smooth transitions

### 5. Confetti Animation

Canvas-based celebration effect:
- Falling colorful particles
- Gravity simulation
- Auto-cleanup
- Performance optimized

---

## Usage Guide

### Step 1: Register a New Account

1. Go to `http://localhost:4000/register`
2. Fill in the registration form:
   - **UID:** e.g., `USR001`
   - **Username:** e.g., `john_doe`
   - **Email:** e.g., `john@example.com`
   - **Phone:** e.g., `+1234567890`
   - **Password:** At least 8 characters
   - **Role:** Select `Customer`
3. Click "Register"
4. You'll be redirected to login page

### Step 2: Login

1. Go to `http://localhost:4000/login`
2. Enter your **username** and **password**
3. Click "Login"
4. You'll be redirected to dashboard

### Step 3: Check Balance

1. On the dashboard, click "Check Balance"
2. Your balance will display with animation
3. Confetti celebration plays!
4. Default initial balance is **₹100,000** (configurable)

### Step 4: Logout

1. Click "Sign Out" button
2. You'll be redirected to login page
3. Session token is cleared

### Testing with Postman

**Register:**
```
POST http://localhost:4000/api/auth/register
Body (JSON):
{
  "uid": "USR001",
  "username": "testuser",
  "email": "test@example.com",
  "phone": "+1234567890",
  "password": "Test@1234",
  "role": "Customer"
}
```

**Login:**
```
POST http://localhost:4000/api/auth/login
Body (JSON):
{
  "username": "testuser",
  "password": "Test@1234"
}
```

**Get Balance (requires cookie):**
```
GET http://localhost:4000/api/user/balance
Cookies: kodbank_token=<JWT from login>
```

---

## Production Hardening

### 🔴 Important: Before Deploying to Production

#### 1. Environment Setup

```bash
# Generate strong JWT secret
openssl rand -base64 32

# Update .env
NODE_ENV=production
JWT_SECRET=<generated-secret>
COOKIE_SECURE=true
DB_SSL=true  # For cloud databases
```

#### 2. Security Hardening

```javascript
// Add to server/app.js

// HTTPS/SSL
const https = require('https');
const fs = require('fs');

// Rate Limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

// CORS Configuration
app.use(cors({
  origin: 'https://your-domain.com',
  credentials: true
}));

// Helmet for security headers
const helmet = require('helmet');
app.use(helmet());

// CSRF Protection
const csrf = require('csurf');
app.use(csrf());

// Input Validation
const { body, validationResult } = require('express-validator');

// Logging
const morgan = require('morgan');
app.use(morgan('combined'));
```

#### 3. Database Security

```javascript
// Use environment variables
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: process.env.DB_SSL === 'true' ? 'Amazon RDS' : false
});

// Use prepared statements (prevents SQL injection)
const query = 'SELECT * FROM KodUser WHERE username = ?';
connection.query(query, [username], (err, results) => { ... });
```

#### 4. Password Requirements

Enforce strong password policy:
```javascript
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

if (!passwordRegex.test(password)) {
  throw new Error('Password must be 8+ chars with uppercase, lowercase, number, and symbol');
}
```

#### 5. Token Management

- Implement token refresh mechanism
- Add logout-all-sessions endpoint
- Track token usage patterns
- Implement token rotation

#### 6. Monitoring & Logging

- Log all authentication attempts
- Alert on suspicious activity
- Monitor failed login attempts
- Track token usage

#### 7. HTTPS Setup

```bash
# Generate self-signed certificate (testing)
openssl req -nodes -new -x509 -keyout server.key -out server.cert -days 365

# Use Let's Encrypt in production (free)
certbot certonly --standalone -d yourdomain.com
```

#### 8. Database Backups

```bash
# Automated daily backups
mysqldump -u root -p kodbank > backup_$(date +%Y%m%d).sql

# Set up automated backups with cron
0 2 * * * mysqldump -u root -ppassword kodbank > /backups/kodbank_$(date +\%Y\%m\%d).sql
```

---

## Troubleshooting

### ❌ Cannot Connect to Database

**Problem:** `Error: connect ECONNREFUSED 127.0.0.1:3306`

**Solutions:**
```bash
# 1. Check MySQL is running
sudo systemctl status mysql

# 2. Start MySQL if stopped
sudo systemctl start mysql

# 3. Verify .env credentials
cat .env | grep DB_

# 4. Test connection manually
mysql -h localhost -u root -p
```

### ❌ Port 4000 Already in Use

**Problem:** `Error: listen EADDRINUSE :::4000`

**Solutions:**
```bash
# 1. Change port in .env
PORT=5000

# 2. Or kill process using port
# Linux/macOS:
lsof -ti :4000 | xargs kill -9

# Windows:
netstat -ano | findstr :4000
taskkill /PID <PID> /F
```

### ❌ JWT Token Verification Failed

**Problem:** `Invalid token` or `Token expired`

**Solutions:**
```bash
# 1. Check JWT_SECRET is consistent
echo $JWT_SECRET

# 2. Verify token expiry setting
# Default 1h - increase in .env: JWT_EXPIRY=24h

# 3. Clear browser cookies and re-login
# Inspect → Application → Cookies → Delete kodbank_token

# 4. Check server time matches system time
date  # Verify system time
```

### ❌ CORS Errors

**Problem:** `Access to XMLHttpRequest blocked by CORS`

**Solution:**
```javascript
// Add to server/app.js
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:4000',
  credentials: true
}));
```

### ❌ bcrypt Errors

**Problem:** `Error: data and hash arguments required` or `bcrypt module not found`

**Solutions:**
```bash
# Reinstall bcrypt
npm uninstall bcrypt
npm install bcrypt

# On Windows, you may need build tools
npm install --global windows-build-tools
npm install bcrypt
```

### ❌ Missing Dependencies

**Problem:** `Cannot find module 'express'`

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### ❌ Cookie Not Being Set

**Problem:** JWT cookie not appearing in browser

**Solutions:**
```bash
# 1. Check COOKIE_SECURE setting
# For HTTP development: COOKIE_SECURE=false
# For HTTPS production: COOKIE_SECURE=true

# 2. Verify credentials: 'include' in fetch
fetch('/api/user/balance', {
  method: 'GET',
  credentials: 'include'  // Important!
})

# 3. Check SameSite attribute
// In backend: res.cookie with SameSite='Lax' or 'Strict'
```

### ❌ Database Table Errors

**Problem:** `Table doesn't exist` or `Unknown column`

**Solutions:**
```bash
# 1. Verify tables exist
mysql -u root -p kodbank -e "SHOW TABLES;"

# 2. Describe table structure
mysql -u root -p kodbank -e "DESCRIBE KodUser;"

# 3. Re-run table creation SQL if needed
mysql -u root -p kodbank < create_tables.sql
```

---

## Contributing

We welcome contributions! Here's how to get involved:

### 1. Fork the Repository

Click the "Fork" button on GitHub.

### 2. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 3. Make Your Changes

```bash
# Make improvements
git add .
git commit -m "feat: add your feature description"
```

### 4. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

### Contribution Ideas

- [ ] Add two-factor authentication (2FA)
- [ ] Implement transaction history
- [ ] Add money transfer functionality
- [ ] Create admin dashboard
- [ ] Add email notifications
- [ ] Implement account recovery
- [ ] Add input sanitization
- [ ] Create unit tests
- [ ] Improve error handling
- [ ] Add rate limiting

### Code Standards

- Follow existing code style
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation
- Use meaningful commit messages

---

## Performance Tips

### Database Optimization

```sql
-- Add indexes for frequently queried columns
CREATE INDEX idx_username ON KodUser(username);
CREATE INDEX idx_uid ON UserToken(uid);
CREATE INDEX idx_expiry ON UserToken(expiry);

-- Regular maintenance
ANALYZE TABLE KodUser;
ANALYZE TABLE UserToken;
```

### Frontend Optimization

- Minify CSS and JavaScript
- Compress images
- Use lazy loading
- Implement caching
- Code splitting

### Backend Optimization

- Use connection pooling
- Cache frequently accessed data
- Implement pagination
- Monitor query performance
- Use CDN for static assets

---

## Deployment Guide

### Heroku Deployment

```bash
# 1. Install Heroku CLI
npm install -g heroku

# 2. Login to Heroku
heroku login

# 3. Create Heroku app
heroku create your-app-name

# 4. Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set DB_HOST=your_database_host

# 5. Push to Heroku
git push heroku main
```

### AWS EC2 Deployment

```bash
# 1. SSH into EC2 instance
ssh -i your-key.pem ubuntu@your-ec2-ip

# 2. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# 3. Clone repository
git clone https://github.com/Sreddy08840/kodnestbank.git
cd kodnestbank

# 4. Install dependencies
npm install

# 5. Set environment variables
nano .env

# 6. Start application (with PM2 for production)
npm install -g pm2
pm2 start server/server.js
pm2 startup
pm2 save
```

---

## License

This project is provided as-is for educational purposes.

---

## Support & Resources

### Documentation
- [Express.js Docs](https://expressjs.com/)
- [JWT Documentation](https://jwt.io/)
- [bcrypt Documentation](https://www.npmjs.com/package/bcrypt)
- [MySQL Documentation](https://dev.mysql.com/doc/)

### Community & Help
- [Stack Overflow - Node.js](https://stackoverflow.com/questions/tagged/node.js)
- [Stack Overflow - Express](https://stackoverflow.com/questions/tagged/express)
- [GitHub Issues](https://github.com/Sreddy08840/kodnestbank/issues)

### Security Resources
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/nodejs-security/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)

---

## Roadmap

Planned features for future versions:

- [ ] Two-factor authentication (2FA)
- [ ] Transaction history and statements
- [ ] Money transfer between accounts
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Account recovery via email
- [ ] Multi-currency support
- [ ] API rate limiting
- [ ] Automated tests (Jest/Mocha)
- [ ] Docker containerization
- [ ] Kubernetes deployment

---

## Authors & Acknowledgments

- **Developer:** [Sreddy08840](https://github.com/Sreddy08840)
- **Inspired by:** Modern banking applications and security best practices

---

## Change Log

### Version 1.0.0 (Current Release)

**Features:**
- ✅ User registration with validation
- ✅ Secure login with JWT
- ✅ HTTP-only cookie storage
- ✅ Protected dashboard
- ✅ Balance retrieval
- ✅ Glassmorphism UI
- ✅ Confetti animation

**Security:**
- ✅ bcrypt password hashing
- ✅ JWT token authentication
- ✅ Token expiry validation
- ✅ Protected API routes

---

## Quick Links

- **GitHub:** [kodnestbank](https://github.com/Sreddy08840/kodnestbank)
- **Author:** [@Sreddy08840](https://github.com/Sreddy08840)
- **Issues:** [Report a bug](https://github.com/Sreddy08840/kodnestbank/issues)

---

**Last Updated:** April 2026
**Status:** Active Development 🚀
**License:** Educational Use

---

## Quick Commands Reference

```bash
# Setup
npm install
npm run dev

# Database
mysql -u root -p kodbank < create_tables.sql

# Testing with Postman
POST http://localhost:4000/api/auth/register
POST http://localhost:4000/api/auth/login
GET http://localhost:4000/api/user/balance

# Deployment
npm run build
npm start

# Debugging
node --inspect server/server.js
```

---

Made with ❤️ for secure banking education

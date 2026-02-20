const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const errorHandler = require('./middleware/errorHandler');
const { protectPage } = require('./middleware/authMiddleware');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const clientPath = path.join(__dirname, '../client');

// API routes first
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

// Page routes
app.get('/', (req, res) => {
  res.redirect('/register');
});

app.get('/register', (req, res) => {
  res.sendFile(path.join(clientPath, 'pages', 'register.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(clientPath, 'pages', 'login.html'));
});

app.get('/userdashboard', protectPage, (req, res) => {
  res.sendFile(path.join(clientPath, 'pages', 'dashboard.html'));
});

// Static files (after specific routes)
app.use(express.static(clientPath));

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use(errorHandler);

module.exports = app;


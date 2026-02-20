const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const userModel = require('../models/userModel');
const tokenModel = require('../models/tokenModel');

const COOKIE_NAME = process.env.COOKIE_NAME || 'kodbank_token';
const JWT_EXPIRY = process.env.JWT_EXPIRY || '1h';

const register = async (req, res, next) => {
  try {
    const { uid, username, password, email, phone, role } = req.body;

    if (!uid || !username || !password || !email || !phone) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (role && role !== 'Customer') {
      return res.status(400).json({ message: 'Invalid role. Only Customer is allowed.' });
    }

    const existing = await userModel.findByUsername(username);
    if (existing) {
      return res.status(409).json({ message: 'Username already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await userModel.createUser({
      uid,
      username,
      email,
      passwordHash,
      phone,
      role: 'Customer',
      balance: 100000
    });

    return res.status(201).json({ message: 'Registration successful. Redirecting to login...' });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const user = await userModel.findByUsername(username);
    if (!user) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const payload = {
      sub: user.username,
      uid: user.uid,
      role: user.role
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: JWT_EXPIRY
    });

    const expiresInMs = 60 * 60 * 1000; // 1 hour default
    const expiryDate = new Date(Date.now() + expiresInMs);

    await tokenModel.storeToken({
      token,
      uid: user.uid,
      expiry: expiryDate
    });

    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === 'true',
      sameSite: 'lax',
      maxAge: expiresInMs
    });

    return res.status(200).json({ message: 'Login successful. Redirecting to dashboard...' });
  } catch (err) {
    next(err);
  }
};

const logout = (req, res) => {
  res.clearCookie(COOKIE_NAME);
  return res.status(200).json({ message: 'Logged out successfully' });
};

module.exports = {
  register,
  login,
  logout
};


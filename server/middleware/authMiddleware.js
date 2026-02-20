const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const { findValidToken } = require('../models/tokenModel');

const COOKIE_NAME = process.env.COOKIE_NAME || 'kodbank_token';

const attachCookieParser = cookieParser();

const verifyJwt = async (req, res, next) => {
  try {
    const token = req.cookies[COOKIE_NAME];

    if (!token) {
      return res.status(401).json({ message: 'Authentication token missing' });
    }

    let payload;
    try {
      payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({ message: 'Token expired' });
      }
      return res.status(401).json({ message: 'Invalid token' });
    }

    const tokenRecord = await findValidToken(token);
    if (!tokenRecord) {
      return res.status(401).json({ message: 'Token is no longer valid' });
    }

    req.user = {
      uid: payload.uid,
      username: payload.sub,
      role: payload.role
    };

    next();
  } catch (err) {
    next(err);
  }
};

const protectPage = async (req, res, next) => {
  try {
    const token = req.cookies[COOKIE_NAME];
    if (!token) {
      return res.redirect('/login');
    }

    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      const tokenRecord = await findValidToken(token);
      if (!tokenRecord) {
        return res.redirect('/login');
      }
      req.user = {
        uid: payload.uid,
        username: payload.sub,
        role: payload.role
      };
      next();
    } catch (err) {
      return res.redirect('/login');
    }
  } catch (err) {
    next(err);
  }
};

module.exports = {
  attachCookieParser,
  verifyJwt,
  protectPage
};


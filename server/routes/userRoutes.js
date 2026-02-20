const express = require('express');
const { getBalance } = require('../controllers/userController');
const { verifyJwt } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/balance', verifyJwt, getBalance);

module.exports = router;


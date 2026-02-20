const userModel = require('../models/userModel');

const getBalance = async (req, res, next) => {
  try {
    const { username } = req.user;

    const row = await userModel.getBalanceByUsername(username);
    if (!row) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ balance: row.balance });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getBalance
};


const pool = require('../config/db');

const createUser = async ({ uid, username, email, passwordHash, phone, role, balance = 100000 }) => {
  const sql = `
    INSERT INTO KodUser (uid, username, email, password, balance, phone, role)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  const params = [uid, username, email, passwordHash, balance, phone, role];
  await pool.execute(sql, params);
};

const findByUsername = async (username) => {
  const [rows] = await pool.execute(
    'SELECT uid, username, email, password, balance, phone, role FROM KodUser WHERE username = ?',
    [username]
  );
  return rows[0] || null;
};

const getBalanceByUsername = async (username) => {
  const [rows] = await pool.execute(
    'SELECT balance FROM KodUser WHERE username = ?',
    [username]
  );
  return rows[0] || null;
};

module.exports = {
  createUser,
  findByUsername,
  getBalanceByUsername
};


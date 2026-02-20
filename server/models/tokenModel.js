const pool = require('../config/db');

const storeToken = async ({ token, uid, expiry }) => {
  const sql = `
    INSERT INTO UserToken (token, uid, expiry)
    VALUES (?, ?, ?)
  `;
  await pool.execute(sql, [token, uid, expiry]);
};

const findValidToken = async (token) => {
  const sql = `
    SELECT tid, token, uid, expiry
    FROM UserToken
    WHERE token = ?
      AND expiry > NOW()
  `;
  const [rows] = await pool.execute(sql, [token]);
  return rows[0] || null;
};

module.exports = {
  storeToken,
  findValidToken
};


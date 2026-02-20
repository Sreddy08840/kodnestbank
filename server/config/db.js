const mysql = require('mysql2/promise');

require('dotenv').config();

const {
  DB_HOST,
  DB_PORT,
  DB_USER,
  DB_PASSWORD,
  DB_NAME,
  DB_SSL
} = process.env;

const pool = mysql.createPool({
  host: DB_HOST,
  port: DB_PORT ? Number(DB_PORT) : 3306,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined
});

// Test connection and ensure schema exists
const initializeDatabase = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');

    // Create KodUser table if it doesn't exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS KodUser (
        uid        VARCHAR(50)   PRIMARY KEY,
        username   VARCHAR(50)   NOT NULL UNIQUE,
        email      VARCHAR(120)  NOT NULL,
        password   VARCHAR(255)  NOT NULL,
        balance    DECIMAL(15,2) NOT NULL DEFAULT 100000.00,
        phone      VARCHAR(30)   NOT NULL,
        role       VARCHAR(20)   NOT NULL
      )
    `);

    // Create UserToken table if it doesn't exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS UserToken (
        tid     BIGINT AUTO_INCREMENT PRIMARY KEY,
        token   VARCHAR(512) NOT NULL,
        uid     VARCHAR(50)  NOT NULL,
        expiry  DATETIME     NOT NULL,
        CONSTRAINT fk_token_user
          FOREIGN KEY (uid) REFERENCES KodUser(uid)
            ON DELETE CASCADE
      )
    `);

    console.log('✅ Database schema ensured (KodUser, UserToken)');
    connection.release();
  } catch (err) {
    console.error('❌ Database initialization error:', err.message);
    console.log('⚠️ Server will continue, but database operations may fail');
  }
};

initializeDatabase();

module.exports = pool;


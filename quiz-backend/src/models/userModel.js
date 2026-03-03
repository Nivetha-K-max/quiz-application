const pool = require('../config/db');

/**
 * Insert a new user into the database.
 * @param {{name: string, email: string, password: string}} user
 * @returns {Promise<import('mysql2').RowDataPacket[]>}
 */
async function createUser(user) {
  const { name, email, password } = user;
  const [result] = await pool.execute(
    'INSERT INTO Users (name, email, password) VALUES (?, ?, ?)',
    [name, email, password]
  );
  return result;
}

/**
 * Find a user by email address.
 * @param {string} email
 * @returns {Promise<import('mysql2').RowDataPacket|null>}
 */
async function getUserByEmail(email) {
  const [rows] = await pool.execute(
    'SELECT id, name, email, password FROM Users WHERE email = ?',
    [email]
  );
  return rows.length ? rows[0] : null;
}

module.exports = {
  createUser,
  getUserByEmail
};

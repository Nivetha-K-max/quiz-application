const pool = require('../config/db');

/**
 * Insert a new response record (quiz attempt).
 * @param {number} userId
 * @param {number} score
 * @param {number} totalQuestions
 * @param {object} connection optional connection object for transactions
 * @returns {Promise<import('mysql2').RowDataPacket>} result
 */
async function createResponse(userId, score, totalQuestions, connection) {
  const conn = connection || pool;
  const [result] = await conn.execute(
    'INSERT INTO Responses (user_id, score, total_questions) VALUES (?, ?, ?)',
    [userId, score, totalQuestions]
  );
  return result;
}

/**
 * Insert an answer row within a transaction.
 * @param {number} responseId
 * @param {number} questionId
 * @param {string} selectedOptionEnum  // option1, option2, option3 or option4
 * @param {object} connection
 */
async function createAnswer(responseId, questionId, selectedOptionEnum, connection) {
  await connection.execute(
    'INSERT INTO Answers (response_id, question_id, selected_option) VALUES (?, ?, ?)',
    [responseId, questionId, selectedOptionEnum]
  );
}

/**
 * Get the latest response for a given user.
 * @param {number} userId
 */
async function getLatestResponseByUser(userId) {
  const [rows] = await pool.execute(
    `SELECT score, submitted_at
     FROM Responses
     WHERE user_id = ?
     ORDER BY submitted_at DESC
     LIMIT 1`,
    [userId]
  );
  return rows.length ? rows[0] : null;
}

module.exports = {
  createResponse,
  createAnswer,
  getLatestResponseByUser
};

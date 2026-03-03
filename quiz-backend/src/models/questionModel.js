const pool = require('../config/db');

/**
 * Fetch questions for a given page.
 */
async function getQuestionsByPage(page, limit = 10) {
  const offset = (page - 1) * limit;

  const [rows] = await pool.query(
    `SELECT id, question, option1, option2, option3, option4
     FROM Questions
     ORDER BY id
     LIMIT ${Number(limit)} OFFSET ${Number(offset)}`
  );

  return rows;
}

/**
 * Retrieve full question records (including correct_answer)
 */
async function getQuestionsByIds(ids) {
  if (!ids || ids.length === 0) return [];

  const placeholders = ids.map(() => '?').join(',');

  const [rows] = await pool.execute(
    `SELECT id, question, option1, option2, option3, option4, correct_answer
     FROM Questions
     WHERE id IN (${placeholders})`,
    ids
  );

  return rows;
}

module.exports = {
  getQuestionsByPage,
  getQuestionsByIds
};
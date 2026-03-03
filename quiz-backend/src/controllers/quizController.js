const pool = require('../config/db');
const questionModel = require('../models/questionModel');
const responseModel = require('../models/responseModel');

const TOTAL_QUESTIONS = 100;
const QUESTIONS_PER_PAGE = 10;
const TOTAL_PAGES = TOTAL_QUESTIONS / QUESTIONS_PER_PAGE;

/**
 * GET /api/quiz/questions?page=1
 */
async function getQuestions(req, res) {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    if (page < 1 || page > TOTAL_PAGES) {
      return res.status(400).json({ message: 'Page must be between 1 and ' + TOTAL_PAGES });
    }

    const questions = await questionModel.getQuestionsByPage(page, QUESTIONS_PER_PAGE);

    res.json({
      page,
      totalPages: TOTAL_PAGES,
      questions // model already omits correct_answer
    });
  } catch (err) {
  console.error("FULL ERROR:", err);
  res.status(500).json({ message: err.message });
}
}

/**
 * POST /api/quiz/submit
 */
async function submitQuiz(req, res) {
  const userId = req.user && req.user.id;
  const answers = req.body.answers;

  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  if (!Array.isArray(answers)) {
    return res.status(400).json({ message: 'Answers must be an array' });
  }

  try {
    // fetch questions data for all ids in the answers
    const questionIds = [...new Set(answers.map(a => a.question_id || a.questionId).filter(id => id != null))];
    const questions = await questionModel.getQuestionsByIds(questionIds);
    const questionMap = {};
    questions.forEach(q => (questionMap[q.id] = q));

    let score = 0;

    // helper to convert index or text to enum value
    function toOptionEnum(question, value) {
      if (!question || value == null) return null;
      // If value is a number (index), convert to option1/option2/option3/option4
      if (typeof value === 'number') {
        return `option${value + 1}`;
      }
      // If value is text, find matching option
      for (let i = 1; i <= 4; i++) {
        if (question[`option${i}`] === value) {
          return `option${i}`;
        }
      }
      return null;
    }

    // compute score
    for (const ans of answers) {
      const qId = ans.question_id || ans.questionId;
      const q = questionMap[qId];
      if (!q) continue;

      const selectedEnum = toOptionEnum(q, ans.selected_option || ans.selectedOption);
      if (!selectedEnum) continue;

      if (selectedEnum === q.correct_answer) {
        score += 1;
      }
    }

    // persist in transaction
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      const responseResult = await responseModel.createResponse(userId, score, TOTAL_QUESTIONS, connection);
      const responseId = responseResult.insertId;

      for (const ans of answers) {
        const qId = ans.question_id || ans.questionId;
        const q = questionMap[qId];
        if (!q) continue;
        const selectedEnum = toOptionEnum(q, ans.selected_option || ans.selectedOption);
        if (!selectedEnum) continue;

        await responseModel.createAnswer(responseId, qId, selectedEnum, connection);
      }

      await connection.commit();
      connection.release();

      const percentage = ((score / TOTAL_QUESTIONS) * 100).toFixed(2);
      res.json({ score, totalQuestions: TOTAL_QUESTIONS, percentage });
    } catch (txErr) {
      await connection.rollback();
      connection.release();
      console.error('Transaction failed:', txErr);
      res.status(500).json({ message: 'Failed to save quiz results' });
    }
  } catch (err) {
    console.error('Error submitting quiz:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
}

/**
 * GET /api/quiz/result/:userId
 */
async function getResult(req, res) {
  const { userId } = req.params;
  if (!userId) {
    return res.status(400).json({ message: 'Missing userId parameter' });
  }

  try {
    const result = await responseModel.getLatestResponseByUser(userId);
    if (!result) {
      return res.status(404).json({ message: 'No quiz submission found for this user' });
    }

    const percentage = ((result.score / TOTAL_QUESTIONS) * 100).toFixed(2);
    res.json({ score: result.score, totalQuestions: TOTAL_QUESTIONS, percentage, submitted_at: result.submitted_at });
  } catch (err) {
    console.error('Error fetching result:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
}

module.exports = {
  getQuestions,
  submitQuiz,
  getResult
};

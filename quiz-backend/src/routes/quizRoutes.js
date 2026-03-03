const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const { authenticateToken } = require('../middleware/authMiddleware');

// all routes below require authentication
// router.get('/questions', authenticateToken, quizController.getQuestions);
// router.post('/submit', authenticateToken, quizController.submitQuiz);
// router.get('/result/:userId', authenticateToken, quizController.getResult);
router.get('/questions', quizController.getQuestions);
router.post('/submit', quizController.submitQuiz);
router.get('/result/:userId', quizController.getResult);
module.exports = router;

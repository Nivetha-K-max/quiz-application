const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const pool = require('./src/config/db');

dotenv.config();

const app = express();

// global middleware
app.use(cors());
app.use(express.json());

// simple root route
app.get('/', (req, res) => {
  res.json({ message: 'FSD Quiz Backend is running' });
});

// import routes
const authRoutes = require('./src/routes/authRoutes');

// mount authentication endpoints
app.use('/api/auth', authRoutes);

// quiz module (routes protected by JWT)
const { authenticateToken } = require('./src/middleware/authMiddleware');
const quizRoutes = require('./src/routes/quizRoutes');
app.use('/api/quiz', authenticateToken, quizRoutes);  // all quiz endpoints require a valid JWT

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
});
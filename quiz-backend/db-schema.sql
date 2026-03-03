-- =====================================================
-- FSD QUIZ BACKEND - PRODUCTION DATABASE SCHEMA
-- =====================================================

-- Optional: Reset everything (Use carefully)
DROP DATABASE IF EXISTS fsd_quiz;

-- Create Database
CREATE DATABASE fsd_quiz;
USE fsd_quiz;

-- =====================================================
-- USERS TABLE
-- =====================================================
CREATE TABLE Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Index for faster login lookup
CREATE INDEX idx_users_email ON Users(email);

-- =====================================================
-- QUESTIONS TABLE
-- =====================================================
CREATE TABLE Questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  question TEXT NOT NULL,
  option1 VARCHAR(255) NOT NULL,
  option2 VARCHAR(255) NOT NULL,
  option3 VARCHAR(255) NOT NULL,
  option4 VARCHAR(255) NOT NULL,
  correct_answer ENUM('option1','option2','option3','option4') NOT NULL,
  page_number INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Index for pagination performance
CREATE INDEX idx_questions_page ON Questions(page_number);

-- =====================================================
-- RESPONSES TABLE (Quiz Attempts)
-- =====================================================
CREATE TABLE Responses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  score INT NOT NULL,
  total_questions INT NOT NULL DEFAULT 100,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_response_user
  FOREIGN KEY (user_id)
  REFERENCES Users(id)
  ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================
-- ANSWERS TABLE (Each Question Attempt)
-- =====================================================
CREATE TABLE Answers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  response_id INT NOT NULL,
  question_id INT NOT NULL,
  selected_option ENUM('option1','option2','option3','option4') NOT NULL,

  CONSTRAINT fk_answer_response
  FOREIGN KEY (response_id)
  REFERENCES Responses(id)
  ON DELETE CASCADE,

  CONSTRAINT fk_answer_question
  FOREIGN KEY (question_id)
  REFERENCES Questions(id)
  ON DELETE CASCADE
) ENGINE=InnoDB;

-- Index for faster joins
CREATE INDEX idx_answers_response ON Answers(response_id);
CREATE INDEX idx_answers_question ON Answers(question_id);

-- =====================================================
-- VERIFY STRUCTURE
-- =====================================================
SHOW TABLES;
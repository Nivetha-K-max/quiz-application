require('dotenv').config();
const pool = require('./src/config/db');
const fs = require('fs');
const path = require('path');

async function seed() {
  try {
    // Read questions.json
    const questionsPath = path.join(__dirname, 'questions.json');
    const questionsData = fs.readFileSync(questionsPath, 'utf-8');
    const questions = JSON.parse(questionsData);

    console.log(`📖 Loading ${questions.length} questions from questions.json...`);

    // Clear existing questions (optional - comment out if you want to keep them)
    // await pool.query('DELETE FROM Questions');
    // console.log('🗑️  Cleared existing questions');

    // Map correctAnswer letter (A/B/C/D) to option field name (option1/option2/option3/option4)
    const answerMap = {
      'A': 'option1',
      'B': 'option2',
      'C': 'option3',
      'D': 'option4'
    };

    // Insert each question
    for (const q of questions) {
      const correctOption = answerMap[q.correctAnswer];

      if (!correctOption) {
        console.warn(`⚠️  Invalid correctAnswer for question ${q.id}: ${q.correctAnswer}`);
        continue;
      }

      await pool.query(
        `INSERT INTO Questions 
        (question, option1, option2, option3, option4, correct_answer, page_number)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          q.question,
          q.options[0],  // Option A
          q.options[1],  // Option B
          q.options[2],  // Option C
          q.options[3],  // Option D
          correctOption, // ✅ MUST MATCH ENUM (option1/option2/option3/option4)
          q.pageNumber
        ]
      );
    }

    console.log("✅ 100 Questions Inserted Successfully");
    console.log(`\n📊 Summary:`);
    console.log(`   - Total Questions: ${questions.length}`);
    console.log(`   - Pages: ${Math.ceil(questions.length / 10)}`);
    console.log(`   - Questions per Page: 10`);
    
    process.exit();
  } catch (err) {
    console.error('❌ Error seeding questions:', err.message);
    process.exit(1);
  }
}

seed();
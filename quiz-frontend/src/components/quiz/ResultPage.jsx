import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const ResultPage = ({ result }) => {
  const navigate = useNavigate()
  const { user } = useAuth()

  console.log('Result data received:', result)

  if (!result) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No results available</p>
      </div>
    )
  }

  const correctAnswers = result.score || result.correctAnswers || result.correct_answers || 0
  const totalQuestions = result.totalQuestions || result.total_questions || result.totalQuestion || 100
  const attemptedQuestions = result.attemptedQuestions || result.attempted_questions || result.submittedAnswers?.length || totalQuestions

  const scorePercentage = totalQuestions > 0 
    ? Math.round((correctAnswers / totalQuestions) * 100)
    : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Completed! 🎉</h1>
            <p className="text-gray-600">Great effort, {user?.name || 'Guest'}!</p>
          </div>

          {/* Score Circle */}
          <div className="flex justify-center mb-8">
            <div className="relative w-40 h-40">
              <svg className="absolute inset-0 w-full h-full">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#3b82f6"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${(scorePercentage / 100) * 439.8} 439.8`}
                  strokeLinecap="round"
                  transform="rotate(-90 80 80)"
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-4xl font-bold text-blue-600">{scorePercentage}%</p>
                  <p className="text-sm text-gray-600">Score</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <p className="text-gray-600 text-sm mb-1">Correct Answers</p>
              <p className="text-3xl font-bold text-blue-600">{correctAnswers}</p>
            </div>
            <div className="bg-yellow-50 rounded-lg p-4 text-center">
              <p className="text-gray-600 text-sm mb-1">Total Questions</p>
              <p className="text-3xl font-bold text-yellow-600">{totalQuestions}</p>
            </div>
            <div className="bg-red-50 rounded-lg p-4 text-center">
              <p className="text-gray-600 text-sm mb-1">Incorrect Answers</p>
              <p className="text-3xl font-bold text-red-600">
                {totalQuestions - correctAnswers}
              </p>
            </div>
          </div>

          {/* Additional Stats */}
          <div className="bg-gray-50 rounded-lg p-4 mb-8">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600 text-sm">Questions Attempted</p>
                <p className="text-2xl font-bold text-gray-900">{attemptedQuestions}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Attempted Rate</p>
                <p className="text-2xl font-bold text-gray-900">
                  {totalQuestions > 0
                    ? Math.round((attemptedQuestions / totalQuestions) * 100)
                    : 0}
                  %
                </p>
              </div>
            </div>
          </div>

          {/* Feedback Message */}
          <div className="mb-8">
            {scorePercentage >= 80 && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 font-medium">
                  🌟 Excellent performance! You've mastered this quiz.
                </p>
              </div>
            )}
            {scorePercentage >= 60 && scorePercentage < 80 && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800 font-medium">
                  👍 Good job! Keep practicing to improve further.
                </p>
              </div>
            )}
            {scorePercentage < 60 && (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-800 font-medium">
                  💪 Don't worry! Review the material and try again.
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/quiz')}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
            >
              Try Another Quiz
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-4 rounded-lg transition-colors duration-200"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResultPage

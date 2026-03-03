import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { quizService } from '../services/authService'
import logger from '../lib/logger'

const DashboardPage = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    quizzesAttempted: 0,
    averageScore: 0,
    bestScore: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardStats = async () => {
      if (!user?._id && !user?.id) return

      setLoading(true)
      try {
        const userId = user._id || user.id
        const response = await quizService.getResult(userId)
        const result = response.data

        console.log('Dashboard data:', result)

        const score = result.score || 0
        const totalQuestions = result.totalQuestions || 100
        const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0

        setStats({
          quizzesAttempted: 1,
          averageScore: percentage,
          bestScore: percentage,
        })
      } catch (error) {
        logger.error('Failed to fetch dashboard stats', error)
        console.error('Dashboard error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardStats()
  }, [user])

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600 mb-8">Welcome, {user?.name}!</p>

          {/* User Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 rounded-lg p-6">
              <p className="text-gray-600 text-sm mb-2">User Name</p>
              <p className="text-2xl font-bold text-gray-900">{user?.name}</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-6">
              <p className="text-gray-600 text-sm mb-2">Email Address</p>
              <p className="text-2xl font-bold text-gray-900">{user?.email}</p>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Quizzes Attempted</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {loading ? '...' : stats.quizzesAttempted}
                  </p>
                </div>
                <span className="text-4xl">📝</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Average Score</p>
                  <p className="text-3xl font-bold text-green-600">
                    {loading ? '...' : `${stats.averageScore}%`}
                  </p>
                </div>
                <span className="text-4xl">📊</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Best Score</p>
                  <p className="text-3xl font-bold text-purple-600">
                    {loading ? '...' : `${stats.bestScore}%`}
                  </p>
                </div>
                <span className="text-4xl">🏆</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/quiz')}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
            >
              Start New Quiz
            </button>
            <button 
              onClick={() => navigate('/result')}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition-colors duration-200"
            >
              View Last Result
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage

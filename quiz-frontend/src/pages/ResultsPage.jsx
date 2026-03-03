import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'
import { useAuth } from '../context/AuthContext'
import { quizService } from '../services/authService'
import ResultPage from '../components/quiz/ResultPage'

const ResultsPage = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { quizResult, setQuizResult, loading, setLoading } = useQuiz()

  useEffect(() => {
    const loadResults = async () => {
      if (!user?._id && !user?.id) {
        navigate('/login')
        return
      }

      setLoading(true)
      try {
        const userId = user._id || user.id
        const response = await quizService.getResult(userId)
        setQuizResult(response.data)
      } catch (error) {
        console.error('Failed to load results:', error)
        alert('No quiz results found. Please take a quiz first.')
        navigate('/')
      } finally {
        setLoading(false)
      }
    }

    loadResults()
  }, [user, setQuizResult, setLoading, navigate])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your results...</p>
        </div>
      </div>
    )
  }

  return <ResultPage result={quizResult} />
}

export default ResultsPage

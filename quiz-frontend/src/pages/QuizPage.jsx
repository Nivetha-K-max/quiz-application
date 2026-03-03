import React, { useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'
import { useAuth } from '../context/AuthContext'
import { quizService } from '../services/authService'
import { handleApiError } from '../lib/errorHandler'
import { ROUTES, QUIZ_CONFIG } from '../constants'
import logger from '../lib/logger'
import QuestionCard from '../components/quiz/QuestionCard'
import Pagination from '../components/quiz/Pagination'

const QuizPage = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const {
    currentPage,
    setCurrentPage,
    questions,
    setQuestions,
    allQuestions,
    mergeQuestions,
    answers,
    selectAnswer,
    getAnswer,
    areAllQuestionsAnswered,
    totalPages,
    setTotalPages,
    loading,
    setLoading,
    previousPage,
    setSubmitted,
    setQuizResult,
  } = useQuiz()

  const areCurrentPageQuestionsAnswered = useCallback(() => {
    return questions.every((q) => answers[q._id] !== undefined)
  }, [questions, answers])

  const handleNextPage = useCallback(() => {
    if (!areCurrentPageQuestionsAnswered()) {
      alert('Please answer all 10 questions on this page before proceeding')
      return
    }
    if (currentPage < totalPages) {
      setQuestions([])
      setCurrentPage((prev) => prev + 1)
      window.scrollTo(0, 0)
    }
  }, [currentPage, totalPages, areCurrentPageQuestionsAnswered, setQuestions])

  const loadQuestions = useCallback(async () => {
    setLoading(true)
    try {
      const response = await quizService.getQuestions(currentPage)
      const respData = response?.data ?? response

      let questionsPayload = []
      if (Array.isArray(respData)) {
        questionsPayload = respData
      } else if (respData.questions) {
        questionsPayload = respData.questions
      } else if (respData.data?.questions) {
        questionsPayload = respData.data.questions
      } else if (respData.items) {
        questionsPayload = respData.items
      }

      const normalizedQuestions = questionsPayload
        .map((q, idx) => {
          if (!q) return null
          const id = q._id || q.id || q.questionId || q.question_id || `q-${currentPage}-${idx}`
          return { ...q, _id: id }
        })
        .filter(Boolean)

      mergeQuestions(normalizedQuestions)
      setQuestions(normalizedQuestions)
      setTotalPages(respData.totalPages || respData.total_pages || QUIZ_CONFIG.DEFAULT_TOTAL_PAGES)
      
      logger.info('Questions loaded', { page: currentPage, count: normalizedQuestions.length })
    } catch (error) {
      const errorInfo = handleApiError(error)
      
      let errorMsg = 'Failed to load questions. '
      if (errorInfo.isUnauthorized) {
        errorMsg += 'Please login again.'
        setTimeout(() => navigate(ROUTES.LOGIN), 2000)
      } else if (errorInfo.isNotFound) {
        errorMsg += 'Questions not found.'
      } else {
        errorMsg += errorInfo.message
      }
      
      alert(errorMsg)
    } finally {
      setLoading(false)
    }
  }, [currentPage, setQuestions, setLoading, setTotalPages, mergeQuestions, navigate])

  useEffect(() => {
    loadQuestions()
  }, [currentPage])

  const handleSubmit = useCallback(async () => {
    if (!window.confirm('Are you sure you want to submit your quiz?')) {
      return
    }

    setLoading(true)
    try {
      console.log('All questions:', allQuestions)
      console.log('All answers:', answers)
      
      const questionsToSubmit = Object.values(allQuestions)
      console.log('Questions to submit:', questionsToSubmit)
      
      const submissionAnswers = questionsToSubmit
        .filter((q) => {
          const hasValidId = q._id && q._id !== 'undefined'
          const hasAnswer = answers[q._id] !== undefined
          console.log(`Question ${q._id}: hasValidId=${hasValidId}, hasAnswer=${hasAnswer}`)
          return hasValidId && hasAnswer
        })
        .map((q) => {
          const selectedIdx = answers[q._id]
          console.log(`Mapping question ${q._id} with answer index ${selectedIdx}`)
          return {
            questionId: String(q._id),
            selectedOption: Number(selectedIdx),
          }
        })

      console.log('Submission answers:', submissionAnswers)

      if (submissionAnswers.length === 0) {
        alert('No valid answers to submit')
        setLoading(false)
        return
      }

      const payload = {
        userId: String(user._id || user.id),
        answers: submissionAnswers,
      }

      console.log('Final payload:', JSON.stringify(payload, null, 2))

      const response = await quizService.submitQuiz(payload)

      setSubmitted(true)
      setQuizResult(response.data)
      navigate(ROUTES.RESULT)
    } catch (error) {
      const errorInfo = handleApiError(error)
      console.error('Full error:', error)
      console.error('Error response:', error?.response?.data)
      alert(`Submission failed: ${errorInfo.message}`)
    } finally {
      setLoading(false)
    }
  }, [allQuestions, answers, user, setLoading, setSubmitted, setQuizResult, navigate])

  if (loading && questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading questions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Quiz Assessment</h1>
          <p className="text-gray-600 mt-2">
            Page {currentPage} of {totalPages}
          </p>
        </div>

        <div className="space-y-6">
          {questions.map((question, index) => (
            <QuestionCard
              key={question._id}
              question={question}
              questionNumber={(currentPage - 1) * QUIZ_CONFIG.QUESTIONS_PER_PAGE + index + 1}
              selectedIndex={getAnswer(question._id)}
              onSelect={(optionIndex) => selectAnswer(question._id, optionIndex)}
              disabled={loading}
            />
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onNext={handleNextPage}
          onPrev={previousPage}
          disabled={loading}
        />

        {currentPage === totalPages && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-8 py-3 rounded-lg font-semibold transition-colors duration-200 bg-green-600 hover:bg-green-700 text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Submit Quiz'}
            </button>
          </div>
        )}

        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
          <p className="text-yellow-800">
            Testing mode: You can submit without answering all questions
          </p>
        </div>
      </div>
    </div>
  )
}

export default QuizPage

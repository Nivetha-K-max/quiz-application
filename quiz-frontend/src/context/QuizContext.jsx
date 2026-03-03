import React, { createContext, useState, useContext, useCallback } from 'react'
import logger from '../lib/logger'

const QuizContext = createContext()

export const QuizProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const [questions, setQuestions] = useState([])
  const [allQuestions, setAllQuestions] = useState({})
  const [answers, setAnswers] = useState({})
  const [totalPages, setTotalPages] = useState(10)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [quizResult, setQuizResult] = useState(null)

  const selectAnswer = useCallback((questionId, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }))
    logger.debug('Answer selected', { questionId, optionIndex })
  }, [])

  const mergeQuestions = useCallback((pageQuestions = []) => {
    if (!Array.isArray(pageQuestions)) return
    setAllQuestions((prev) => {
      const copy = { ...prev }
      pageQuestions.forEach((q) => {
        if (!q) return
        const id = q._id || q.id || q.questionId || q.question_id
        if (!id) return
        copy[id] = { ...q, _id: id }
      })
      return copy
    })
  }, [])

  const getAnswer = useCallback((questionId) => answers[questionId], [answers])

  const isAnswered = useCallback((questionId) => answers[questionId] !== undefined, [answers])

  const areAllQuestionsAnswered = useCallback(() => {
    const allIds = Object.keys(allQuestions)
    if (allIds.length === 0) return false
    return allIds.every((id) => answers[id] !== undefined)
  }, [allQuestions, answers])

  const nextPage = useCallback(() => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1)
    }
  }, [currentPage, totalPages])

  const previousPage = useCallback(() => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1)
    }
  }, [currentPage])

  const resetQuiz = useCallback(() => {
    setCurrentPage(1)
    setQuestions([])
    setAnswers({})
    setSubmitted(false)
    setQuizResult(null)
    setAllQuestions({})
    logger.info('Quiz reset')
  }, [])

  const value = {
    currentPage,
    setCurrentPage,
    questions,
    setQuestions,
    allQuestions,
    mergeQuestions,
    answers,
    selectAnswer,
    getAnswer,
    isAnswered,
    areAllQuestionsAnswered,
    totalPages,
    setTotalPages,
    loading,
    setLoading,
    nextPage,
    previousPage,
    submitted,
    setSubmitted,
    quizResult,
    setQuizResult,
    resetQuiz,
  }

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>
}

export const useQuiz = () => {
  const context = useContext(QuizContext)
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider')
  }
  return context
}

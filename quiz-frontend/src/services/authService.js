import api from './api'
import { API_ENDPOINTS, STORAGE_KEYS } from '../constants'
import logger from '../lib/logger'

export const authService = {
  login: async (email, password) => {
    try {
      const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, { email, password })
      logger.info('Login successful')
      return response
    } catch (error) {
      logger.error('Login failed', { email })
      throw error
    }
  },

  register: async (name, email, password) => {
    try {
      const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, { name, email, password })
      logger.info('Registration successful')
      return response
    } catch (error) {
      logger.error('Registration failed', { email })
      throw error
    }
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
    localStorage.removeItem(STORAGE_KEYS.USER)
    logger.info('User logged out')
  },

  getToken: () => localStorage.getItem(STORAGE_KEYS.TOKEN),

  getUser: () => {
    const user = localStorage.getItem(STORAGE_KEYS.USER)
    return user ? JSON.parse(user) : null
  },

  setUser: (user, token) => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
    localStorage.setItem(STORAGE_KEYS.TOKEN, token)
  },
}

export const quizService = {
  getQuestions: async (page = 1) => {
    try {
      const response = await api.get(`${API_ENDPOINTS.QUIZ.QUESTIONS}?page=${page}`)
      logger.debug('Questions fetched', { page })
      return response
    } catch (error) {
      logger.error('Failed to fetch questions', { page })
      throw error
    }
  },

  submitQuiz: async (payload) => {
    try {
      const response = await api.post(API_ENDPOINTS.QUIZ.SUBMIT, payload)
      logger.info('Quiz submitted successfully')
      return response
    } catch (error) {
      logger.error('Quiz submission failed', { userId: payload.userId })
      throw error
    }
  },

  getResult: async (userId) => {
    try {
      const response = await api.get(`${API_ENDPOINTS.QUIZ.RESULT}/${userId}`)
      logger.debug('Results fetched', { userId })
      return response
    } catch (error) {
      logger.error('Failed to fetch results', { userId })
      throw error
    }
  },
}

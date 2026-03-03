import logger from './logger'
import { HTTP_STATUS } from '../constants'

export class AppError extends Error {
  constructor(message, statusCode = 500, isOperational = true) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = isOperational
    Error.captureStackTrace(this, this.constructor)
  }
}

export const handleApiError = (error) => {
  const statusCode = error?.response?.status
  const serverMessage = error?.response?.data?.message || error?.response?.data?.error
  const errorMessage = serverMessage || error.message || 'An unexpected error occurred'

  logger.error('API Error', {
    statusCode,
    message: errorMessage,
    url: error?.config?.url,
  })

  return {
    message: errorMessage,
    statusCode,
    isUnauthorized: statusCode === HTTP_STATUS.UNAUTHORIZED,
    isNotFound: statusCode === HTTP_STATUS.NOT_FOUND,
  }
}

export const getErrorMessage = (error) => {
  if (error?.response?.data?.message) return error.response.data.message
  if (error?.response?.data?.error) return error.response.data.error
  if (error?.message) return error.message
  return 'An unexpected error occurred'
}

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
  },
  QUIZ: {
    QUESTIONS: '/quiz/questions',
    SUBMIT: '/quiz/submit',
    RESULT: '/quiz/result',
  },
}

export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
}

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  QUIZ: '/quiz',
  RESULT: '/result',
  DASHBOARD: '/dashboard',
}

export const QUIZ_CONFIG = {
  QUESTIONS_PER_PAGE: 10,
  DEFAULT_TOTAL_PAGES: 10,
}

export const HTTP_STATUS = {
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
}

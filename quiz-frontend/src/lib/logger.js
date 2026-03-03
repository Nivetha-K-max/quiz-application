const LOG_LEVELS = {
  ERROR: 'error',
  WARN: 'warn',
  INFO: 'info',
  DEBUG: 'debug',
}

class Logger {
  constructor() {
    this.isDevelopment = import.meta.env.MODE === 'development'
  }

  error(message, data = {}) {
    console.error(`[ERROR] ${message}`, data)
  }

  warn(message, data = {}) {
    if (this.isDevelopment) {
      console.warn(`[WARN] ${message}`, data)
    }
  }

  info(message, data = {}) {
    if (this.isDevelopment) {
      console.info(`[INFO] ${message}`, data)
    }
  }

  debug(message, data = {}) {
    if (this.isDevelopment) {
      console.debug(`[DEBUG] ${message}`, data)
    }
  }
}

export default new Logger()

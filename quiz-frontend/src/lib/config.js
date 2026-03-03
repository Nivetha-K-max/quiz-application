const config = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
  environment: import.meta.env.MODE || 'development',
  isDevelopment: import.meta.env.MODE === 'development',
  isProduction: import.meta.env.MODE === 'production',
}

export default config

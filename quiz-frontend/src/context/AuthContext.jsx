import React, { createContext, useState, useContext, useEffect } from 'react'
import { authService } from '../services/authService'
import { handleApiError } from '../lib/errorHandler'
import logger from '../lib/logger'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const storedUser = authService.getUser()
    const storedToken = authService.getToken()
    if (storedUser && storedToken) {
      setUser(storedUser)
      setToken(storedToken)
      logger.info('User session restored')
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      setError(null)
      const response = await authService.login(email, password)
      const { user: userData, token: tokenData } = response.data
      
      if (!tokenData) {
        throw new Error('No token received from server')
      }
      
      authService.setUser(userData, tokenData)
      setUser(userData)
      setToken(tokenData)
      return { success: true }
    } catch (err) {
      const errorInfo = handleApiError(err)
      setError(errorInfo.message)
      return { success: false, error: errorInfo.message }
    }
  }

  const register = async (name, email, password) => {
    try {
      setError(null)
      const response = await authService.register(name, email, password)
      const { user: userData, token: tokenData } = response.data
      
      if (!tokenData) {
        throw new Error('No token received from server')
      }
      
      authService.setUser(userData, tokenData)
      setUser(userData)
      setToken(tokenData)
      return { success: true }
    } catch (err) {
      const errorInfo = handleApiError(err)
      setError(errorInfo.message)
      return { success: false, error: errorInfo.message }
    }
  }

  const logout = () => {
    authService.logout()
    setUser(null)
    setToken(null)
    setError(null)
  }

  const value = {
    user,
    token,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!token,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

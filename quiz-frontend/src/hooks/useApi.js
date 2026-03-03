import { useState, useCallback } from 'react'
import { handleApiError } from '../lib/errorHandler'

export const useApi = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const execute = useCallback(async (apiFunc, onSuccess, onError) => {
    setLoading(true)
    setError(null)

    try {
      const response = await apiFunc()
      if (onSuccess) onSuccess(response)
      return { success: true, data: response.data }
    } catch (err) {
      const errorInfo = handleApiError(err)
      setError(errorInfo.message)
      if (onError) onError(errorInfo)
      return { success: false, error: errorInfo }
    } finally {
      setLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setError(null)
    setLoading(false)
  }, [])

  return { loading, error, execute, reset }
}

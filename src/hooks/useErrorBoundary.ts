import { useState, useCallback } from 'react'
import { ErrorHandler } from '@/lib/errorHandler'

export interface UseErrorBoundaryReturn {
  error: Error | null
  hasError: boolean
  resetError: () => void
  captureError: (error: Error, context?: string) => void
}

export const useErrorBoundary = (): UseErrorBoundaryReturn => {
  const [error, setError] = useState<Error | null>(null)

  const resetError = useCallback(() => {
    setError(null)
  }, [])

  const captureError = useCallback((error: Error, context?: string) => {
    const errorDetails = ErrorHandler.handleGraphQLError(error as any)
    ErrorHandler.logError(errorDetails, context)
    setError(error)
  }, [])

  return {
    error,
    hasError: error !== null,
    resetError,
    captureError,
  }
}

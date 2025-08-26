import { config } from './config'

export interface ErrorDetails {
  message: string
  code?: string
  type: 'network' | 'graphql' | 'validation' | 'unknown'
  details?: any
}

interface ApolloErrorLike {
  networkError?: any
  graphQLErrors: Array<{
    message: string
    extensions?: { code?: string }
  }>
  message?: string
}

export class ErrorHandler {
  static handleGraphQLError(error: ApolloErrorLike): ErrorDetails {
    if (config.features.enableDebugMode) {
      console.error('GraphQL Error:', error)
    }

    if (error.networkError) {
      return {
        message: 'Unable to connect to the server. Please check your internet connection.',
        type: 'network',
        details: error.networkError,
      }
    }

    if (error.graphQLErrors.length > 0) {
      const graphQLError = error.graphQLErrors[0]
      return {
        message: this.formatGraphQLErrorMessage(graphQLError.message),
        code: graphQLError.extensions?.code as string,
        type: 'graphql',
        details: graphQLError,
      }
    }

    return {
      message: 'An unexpected error occurred. Please try again.',
      type: 'unknown',
      details: error,
    }
  }

  static handleValidationError(field: string, value: any, rules: string[]): ErrorDetails {
    const message = `Invalid ${field}: ${rules.join(', ')}`

    return {
      message,
      type: 'validation',
      details: { field, value, rules },
    }
  }

  private static formatGraphQLErrorMessage(message: string): string {
    const errorMappings: Record<string, string> = {
      'Product not found': 'The requested product could not be found.',
      'Insufficient stock': 'Not enough stock available for this operation.',
      'Invalid warehouse': 'The specified warehouse is invalid.',
      Unauthorized: 'You are not authorized to perform this action.',
      'Validation failed': 'The provided data is invalid. Please check your input.',
    }

    return errorMappings[message] || message
  }

  static logError(error: ErrorDetails, context?: string): void {
    if (config.features.enableDebugMode) {
      const contextMsg = context ? ` in ${context}` : ''
      console.group(`🚨 Error${contextMsg}`)
      console.error('Message:', error.message)
      console.error('Type:', error.type)
      if (error.code) console.error('Code:', error.code)
      if (error.details) console.error('Details:', error.details)
      console.groupEnd()
    }

    if (config.isProduction && config.features.enableAnalytics) {
      // analytics.track('error', { ...error, context })
    }
  }
}

export const useErrorHandler = () => {
  const handleError = (error: unknown, context?: string) => {
    const errorDetails =
      error && typeof error === 'object' && 'networkError' in error
        ? ErrorHandler.handleGraphQLError(error as ApolloErrorLike)
        : {
            message: (error as Error).message || 'An unexpected error occurred',
            type: 'unknown' as const,
            details: error,
          }

    ErrorHandler.logError(errorDetails, context)
    return errorDetails
  }

  return { handleError }
}

export class RetryHandler {
  static async withRetry<T>(
    operation: () => Promise<T>,
    maxRetries: number = config.api.retryAttempts,
    delay: number = config.api.retryDelay
  ): Promise<T> {
    let lastError: any

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await operation()
      } catch (error) {
        lastError = error

        if (attempt === maxRetries) {
          break
        }

        if (this.shouldNotRetry(error)) {
          break
        }

        await new Promise((resolve) => setTimeout(resolve, delay * attempt))
      }
    }

    throw lastError
  }

  private static shouldNotRetry(error: unknown): boolean {
    if (error && typeof error === 'object' && 'graphQLErrors' in error) {
      return (error as ApolloErrorLike).graphQLErrors.some(
        (err: any) =>
          err.extensions?.code === 'BAD_USER_INPUT' ||
          err.extensions?.code === 'FORBIDDEN' ||
          err.extensions?.code === 'UNAUTHENTICATED'
      )
    }

    return false
  }
}

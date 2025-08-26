/**
 * Application configuration
 * Centralizes environment variables and app settings
 */

export const config = {
  // API Configuration
  graphqlUrl: import.meta.env.VITE_GRAPHQL_URL || 'http://localhost:4000/graphql',

  // App Configuration
  appTitle: import.meta.env.VITE_APP_TITLE || 'SupplySight',
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,

  // Feature Flags
  features: {
    enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
    enableDebugMode: import.meta.env.VITE_DEBUG_MODE === 'true' || import.meta.env.DEV,
  },

  // UI Configuration
  ui: {
    itemsPerPage: 10,
    defaultTheme: 'light' as const,
    animationDuration: 300,
  },

  // API Configuration
  api: {
    timeout: 30000,
    retryAttempts: 3,
    retryDelay: 1000,
  },
} as const

export type Config = typeof config

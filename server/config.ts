/**
 * Server configuration
 */

export const serverConfig = {
  port: process.env.PORT || 4000,

  cors: {
    origin:
      process.env.NODE_ENV === 'production'
        ? process.env.ALLOWED_ORIGINS?.split(',') || ['https://yourdomain.com']
        : ['http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 200,
  },

  security: {
    introspection: process.env.NODE_ENV !== 'production',
    playground: process.env.NODE_ENV !== 'production',
    rateLimiting: {
      windowMs: 15 * 60 * 1000,
      max: 100,
    },
  },

  data: {
    enableMockData: process.env.ENABLE_MOCK_DATA !== 'false',
  },
} as const

export type ServerConfig = typeof serverConfig

import { ApolloServer } from '@apollo/server'
import { startStandaloneServer } from '@apollo/server/standalone'
import { typeDefs } from './schema'
import { resolvers } from './resolvers'
import { serverConfig } from './config'

const server = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: serverConfig.security.introspection,
  formatError: (err) => {
    if (process.env.NODE_ENV !== 'production') {
      console.error('GraphQL Error:', err)
    }

    if (process.env.NODE_ENV === 'production') {
      return new Error('Internal server error')
    }

    return err
  },
})

const startServer = async () => {
  const { url } = await startStandaloneServer(server, {
    listen: { port: Number(serverConfig.port) },
    context: async ({ req, res }) => {
      const origin = req.headers.origin
      const allowedOrigins = serverConfig.cors.origin as string[]

      if (allowedOrigins.includes(origin || '')) {
        res.setHeader('Access-Control-Allow-Origin', origin || '*')
      }

      res.setHeader('Access-Control-Allow-Methods', serverConfig.cors.methods.join(', '))
      res.setHeader('Access-Control-Allow-Headers', serverConfig.cors.allowedHeaders.join(', '))
      res.setHeader('Access-Control-Allow-Credentials', 'true')

      res.setHeader('X-Content-Type-Options', 'nosniff')
      res.setHeader('X-Frame-Options', 'DENY')
      res.setHeader('X-XSS-Protection', '1; mode=block')

      return {
        req,
        res,
      }
    },
  })

  console.log(`GraphQL Server ready at: ${url}`)
  console.log(`GraphQL Playground: ${serverConfig.security.playground ? url : 'disabled'}`)
}

startServer().catch((error) => {
  console.error('Failed to start server:', error)
  process.exit(1)
})

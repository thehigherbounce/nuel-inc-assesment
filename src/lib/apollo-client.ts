import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client'
import { config } from './config'

// Create HTTP link to GraphQL server
const httpLink = createHttpLink({
  uri: config.graphqlUrl,
  credentials: 'same-origin',
})

// Create Apollo Client
export const apolloClient = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache({
    typePolicies: {
      Product: {
        fields: {},
      },
      Query: {
        fields: {
          products: {
            merge(_, incoming: any[]) {
              return incoming
            },
          },
          kpis: {
            merge(_, incoming: any[]) {
              return incoming
            },
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all',
    },
    query: {
      errorPolicy: 'all',
    },
  },
})

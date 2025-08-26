import { ApolloProvider } from '@apollo/client/react'
import { apolloClient } from '@/lib/apollo-client'

interface ApolloAppProviderProps {
  readonly children: React.ReactNode
}

export function ApolloAppProvider({ children }: ApolloAppProviderProps) {
  return <ApolloProvider client={apolloClient}>{children}</ApolloProvider>
}

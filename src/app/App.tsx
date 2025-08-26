import { Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ErrorBoundary } from '@/components/common/error-boundary'
import { LoadingSpinner } from '@/components/common/loading-spinner'
import { ThemeProvider } from '@/app/providers/theme-provider'
import { ApolloAppProvider } from '@/app/providers/apollo-provider'
import { routes } from '@/app/routes'

function App() {
  return (
    <ErrorBoundary>
      <ApolloAppProvider>
        <ThemeProvider defaultTheme="light" storageKey="app-theme">
          <BrowserRouter
            future={{
              v7_startTransition: true,
              v7_relativeSplatPath: true,
            }}
          >
            <div className="min-h-screen bg-background">
              <Suspense
                fallback={
                  <div className="flex items-center justify-center min-h-screen">
                    <LoadingSpinner size="lg" />
                  </div>
                }
              >
                <Routes>
                  {routes.map(({ path, element: Component }) => (
                    <Route key={path} path={path} element={<Component />} />
                  ))}
                </Routes>
              </Suspense>
            </div>
          </BrowserRouter>
        </ThemeProvider>
      </ApolloAppProvider>
    </ErrorBoundary>
  )
}

export default App

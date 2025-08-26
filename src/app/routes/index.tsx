import React from 'react'
import type { RouteConfig } from '@/types'

// Lazy load components for better performance
const DashboardPage = React.lazy(() => import('@/app/pages/dashboard'))

export const routes: RouteConfig[] = [
  {
    path: '/',
    element: DashboardPage,
  },
]

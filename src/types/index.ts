export interface ApiResponse<T = any> {
  data: T
  message: string
  success: boolean
}

export interface RouteConfig {
  path: string
  element: React.LazyExoticComponent<React.ComponentType<any>>
}

export interface ThemeContextType {
  theme: 'light' | 'dark' | 'system'
  setTheme: (theme: 'light' | 'dark' | 'system') => void
}

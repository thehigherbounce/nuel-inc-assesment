export type DateRange = '7d' | '14d' | '30d'

export interface HeaderProps {
  title?: string
  showDateRange?: boolean
  selectedDateRange?: DateRange
  onDateRangeChange?: (range: DateRange) => void
  showThemeToggle?: boolean
  className?: string
  logo?: React.ReactNode
}

export interface DateRangeOption {
  value: DateRange
  label: string
  description?: string
}

import { Header } from '@/components/common'
import { cn } from '@/lib/utils'
import type { DateRange } from '@/types/header'

interface PageLayoutProps {
  children: React.ReactNode
  selectedDateRange: DateRange
  onDateRangeChange: (range: DateRange) => void
  className?: string
  showDateRange?: boolean
  showThemeToggle?: boolean
}

export function PageLayout({
  children,
  selectedDateRange,
  onDateRangeChange,
  className,
  showDateRange = true,
  showThemeToggle = true,
}: PageLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header
        selectedDateRange={selectedDateRange}
        onDateRangeChange={onDateRangeChange}
        showDateRange={showDateRange}
        showThemeToggle={showThemeToggle}
      />
      <main className={cn('flex-1', className)}>{children}</main>
    </div>
  )
}

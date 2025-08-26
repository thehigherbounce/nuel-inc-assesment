import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { APP_CONFIG } from '@/lib/constants'
import type { HeaderProps, DateRangeOption, DateRange } from '@/types/header'

const DEFAULT_DATE_RANGES: DateRangeOption[] = [
  {
    value: '7d',
    label: '7d',
    description: 'Last 7 days',
  },
  {
    value: '14d',
    label: '14d',
    description: 'Last 14 days',
  },
  {
    value: '30d',
    label: '30d',
    description: 'Last 30 days',
  },
]

export function Header({
  title = APP_CONFIG.name,
  showDateRange = true,
  selectedDateRange = '7d',
  onDateRangeChange,
  className,
  logo,
}: HeaderProps) {
  const handleDateRangeChange = (range: DateRange) => {
    onDateRangeChange?.(range)
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        className
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-3">
          {logo || (
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold tracking-tight">{title}</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-4">
          {showDateRange && (
            <div className="flex items-center space-x-1">
              <span className="text-sm font-medium text-muted-foreground mr-2 hidden sm:inline">
                Time Range:
              </span>
              <div className="flex items-center space-x-1 rounded-lg border bg-muted/30 p-1">
                {DEFAULT_DATE_RANGES.map((range) => (
                  <Button
                    key={range.value}
                    variant={selectedDateRange === range.value ? 'default' : 'ghost'}
                    size="sm"
                    className={cn(
                      'h-8 px-3 text-sm font-medium transition-all',
                      selectedDateRange === range.value
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'hover:bg-background hover:text-foreground'
                    )}
                    onClick={() => handleDateRangeChange(range.value)}
                    title={range.description}
                  >
                    {range.label}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

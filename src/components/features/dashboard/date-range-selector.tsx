import { memo } from 'react'
import { Button } from '@/components/ui/button'
import type { DateRange } from '@/types/header'

interface DateRangeSelectorProps {
  selectedRange: DateRange
  onRangeChange: (range: DateRange) => void
}

const DATE_RANGES: { value: DateRange; label: string }[] = [
  { value: '7d', label: '7d' },
  { value: '14d', label: '14d' },
  { value: '30d', label: '30d' },
]

export const DateRangeSelector = memo(
  ({ selectedRange, onRangeChange }: DateRangeSelectorProps) => (
    <div className="flex items-center space-x-2">
      {DATE_RANGES.map(({ value, label }) => (
        <Button
          key={value}
          variant={selectedRange === value ? 'default' : 'outline'}
          size="sm"
          onClick={() => onRangeChange(value)}
          className="h-8 px-3"
        >
          {label}
        </Button>
      ))}
    </div>
  )
)

DateRangeSelector.displayName = 'DateRangeSelector'

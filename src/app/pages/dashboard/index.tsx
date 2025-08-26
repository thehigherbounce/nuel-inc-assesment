import { useState, useCallback, Suspense, lazy, memo } from 'react'
import { LoadingSpinner } from '@/components/common'
import { DateRangeSelector } from '../../../components/features/dashboard/date-range-selector'
import type { DateRange } from '@/types/header'

// Lazy load components for optimal performance
const KPICards = lazy(() =>
  import('../../../components/features/dashboard/kpi-cards').then((m) => ({ default: m.KPICards }))
)
const StockDemandChart = lazy(() =>
  import('../../../components/features/dashboard/stock-demand-chart').then((m) => ({
    default: m.StockDemandChart,
  }))
)
const ProductsTable = lazy(() =>
  import('../../../components/features/dashboard/products-table').then((m) => ({
    default: m.ProductsTable,
  }))
)

const SectionLoader = () => (
  <div className="flex items-center justify-center py-8">
    <LoadingSpinner size="lg" />
  </div>
)

const DashboardHeader = memo(
  ({
    selectedRange,
    onDateRangeChange,
  }: {
    selectedRange: DateRange
    onDateRangeChange: (range: DateRange) => void
  }) => (
    <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container flex h-16 items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">SupplySight</h1>
        <DateRangeSelector selectedRange={selectedRange} onRangeChange={onDateRangeChange} />
      </div>
    </div>
  )
)

DashboardHeader.displayName = 'DashboardHeader'

function DashboardPage() {
  const [selectedRange, setSelectedRange] = useState<DateRange>('7d')

  const handleDateRangeChange = useCallback((range: DateRange) => {
    setSelectedRange(range)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader selectedRange={selectedRange} onDateRangeChange={handleDateRangeChange} />

      <main className="container space-y-8 py-6">
        {/* KPI Cards */}
        <Suspense fallback={<SectionLoader />}>
          <KPICards selectedRange={selectedRange} />
        </Suspense>

        {/* Stock vs Demand Chart */}
        <Suspense fallback={<SectionLoader />}>
          <StockDemandChart selectedRange={selectedRange} />
        </Suspense>

        {/* Products Table */}
        <Suspense fallback={<SectionLoader />}>
          <ProductsTable />
        </Suspense>
      </main>
    </div>
  )
}

export default memo(DashboardPage)

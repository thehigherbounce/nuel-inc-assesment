import { memo } from 'react'
import { useQuery } from '@apollo/client/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { LoadingSpinner } from '@/components/common'
import { GET_PRODUCTS } from '@/graphql/queries'
import type { DateRange } from '@/types/header'
import type { GetProductsData, Product } from '@/types/graphql'

interface KPICardsProps {
  selectedRange: DateRange
}

interface MetricCardProps {
  title: string
  value: string
  description: string
  isLoading?: boolean
}

const MetricCard = memo(({ title, value, description, isLoading }: MetricCardProps) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      {isLoading ? (
        <div className="flex items-center space-x-2">
          <LoadingSpinner size="sm" />
          <span className="text-muted-foreground">Loading...</span>
        </div>
      ) : (
        <>
          <div className="text-2xl font-bold">{value}</div>
          <CardDescription className="text-xs text-muted-foreground">{description}</CardDescription>
        </>
      )}
    </CardContent>
  </Card>
))

MetricCard.displayName = 'MetricCard'

// Calculate fill rate based on business logic: (sum(min(stock, demand)) / sum(demand)) * 100%
const calculateFillRate = (products: Product[]): number => {
  if (products.length === 0) return 0

  const totalFulfilled = products.reduce(
    (sum, product) => sum + Math.min(product.stock, product.demand),
    0
  )

  const totalDemand = products.reduce((sum, product) => sum + product.demand, 0)

  return totalDemand > 0 ? Math.round((totalFulfilled / totalDemand) * 100) : 0
}

export const KPICards = memo(({ selectedRange: _selectedRange }: KPICardsProps) => {
  // Fetch products data
  const {
    data: productsData,
    loading: productsLoading,
    error: productsError,
  } = useQuery<GetProductsData>(GET_PRODUCTS)

  if (productsError) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="flex items-center justify-center py-6">
            <p className="text-sm text-muted-foreground">Failed to load KPI data</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const products = productsData?.products || []
  const isLoading = productsLoading

  // Calculate KPIs
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0)
  const totalDemand = products.reduce((sum, product) => sum + product.demand, 0)
  const fillRate = calculateFillRate(products)

  const metrics = [
    {
      title: 'Total Stock',
      value: isLoading ? '-' : totalStock.toLocaleString(),
      description: 'Total units available across all warehouses',
    },
    {
      title: 'Total Demand',
      value: isLoading ? '-' : totalDemand.toLocaleString(),
      description: 'Total units requested by customers',
    },
    {
      title: 'Fill Rate',
      value: isLoading ? '-' : `${fillRate}%`,
      description: 'Percentage of demand that can be fulfilled',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {metrics.map((metric) => (
        <MetricCard key={metric.title} {...metric} isLoading={isLoading} />
      ))}
    </div>
  )
})

KPICards.displayName = 'KPICards'

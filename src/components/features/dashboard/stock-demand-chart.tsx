import { memo } from 'react'
import { useQuery } from '@apollo/client/react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart'
import { LoadingSpinner } from '@/components/common'
import { GET_KPIS } from '@/graphql/queries'
import { LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts'
import type { DateRange } from '@/types/header'
import type { GetKPIsData, GetKPIsVariables } from '@/types/graphql'

interface StockDemandChartProps {
  selectedRange: DateRange
}

const CHART_CONSTANTS = {
  COLORS: {
    STOCK: 'hsl(142, 76%, 36%)',
    DEMAND: 'hsl(346, 87%, 43%)',
  },
  DIMENSIONS: {
    STROKE_WIDTH: 2,
    DOT_RADIUS: 3,
    ACTIVE_DOT_RADIUS: 4,
    ACTIVE_DOT_STROKE_WIDTH: 1,
    FONT_SIZE: 12,
    TICK_MARGIN: 8,
  },
  GRID: {
    STROKE_DASHARRAY: '3 3',
    OPACITY: 0.3,
  },
  MARGINS: {
    LEFT: 12,
    RIGHT: 12,
    TOP: 12,
    BOTTOM: 12,
  },
  LAYOUT: {
    HEIGHT: 'h-64', // 16rem / 256px - compact height
    WIDTH: 'w-full',
  },
  TOOLTIP: {
    CURSOR_STROKE_WIDTH: 1,
    CURSOR_DASHARRAY: '3 3',
    STYLES: {
      BACKGROUND: 'bg-background/95',
      BORDER: 'border border-border/50',
      SHADOW: 'shadow-lg',
      ROUNDED: 'rounded-lg',
      PADDING: 'p-3',
      BACKDROP: 'backdrop-blur-sm',
    },
  },
  DOMAIN: {
    PADDING_PERCENTAGE: 0.05,
    ROUNDING_FACTOR: 50,
  },
} as const

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

// Custom tooltip component
interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{
    value: number
    dataKey: string
    color: string
    payload?: any
  }>
  label?: string
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (!active || !payload?.length) {
    return null
  }

  const tooltipClasses = [
    CHART_CONSTANTS.TOOLTIP.STYLES.BACKGROUND,
    CHART_CONSTANTS.TOOLTIP.STYLES.BORDER,
    CHART_CONSTANTS.TOOLTIP.STYLES.SHADOW,
    CHART_CONSTANTS.TOOLTIP.STYLES.ROUNDED,
    CHART_CONSTANTS.TOOLTIP.STYLES.PADDING,
    CHART_CONSTANTS.TOOLTIP.STYLES.BACKDROP,
  ].join(' ')

  return (
    <div className={tooltipClasses}>
      <p className="text-sm font-medium text-foreground mb-2">{label}</p>
      <div className="space-y-1">
        {payload.map((entry, index) => (
          <div key={entry.dataKey || index} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-muted-foreground">
              {chartConfig[entry.dataKey as keyof typeof chartConfig]?.label || entry.dataKey}:
            </span>
            <span className="text-sm font-semibold text-foreground">
              {entry.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const chartConfig = {
  stock: {
    label: 'Stock Level',
    color: CHART_CONSTANTS.COLORS.STOCK,
  },
  demand: {
    label: 'Demand',
    color: CHART_CONSTANTS.COLORS.DEMAND,
  },
} satisfies ChartConfig

export const StockDemandChart = memo(({ selectedRange }: StockDemandChartProps) => {
  const {
    data: kpisData,
    loading: kpisLoading,
    error: kpisError,
  } = useQuery<GetKPIsData, GetKPIsVariables>(GET_KPIS, {
    variables: { range: selectedRange },
    fetchPolicy: 'cache-and-network',
  })

  if (kpisError) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Stock vs Demand Trend</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center py-8">
          <p className="text-sm text-muted-foreground">Failed to load chart data</p>
        </CardContent>
      </Card>
    )
  }

  if (kpisLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Stock vs Demand Trend</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center py-8">
          <LoadingSpinner size="lg" />
        </CardContent>
      </Card>
    )
  }

  const chartData = (kpisData?.kpis || []).map((kpi) => ({
    ...kpi,
    date: formatDate(kpi.date),
    stock: kpi.stock,
    demand: kpi.demand,
  }))

  const getYAxisDomain = () => {
    if (!chartData.length) return ['dataMin', 'dataMax']

    const allValues = chartData.flatMap((item) => [item.stock, item.demand])
    const minValue = Math.min(...allValues)
    const maxValue = Math.max(...allValues)

    const padding = (maxValue - minValue) * CHART_CONSTANTS.DOMAIN.PADDING_PERCENTAGE
    const { ROUNDING_FACTOR } = CHART_CONSTANTS.DOMAIN
    const adjustedMin = Math.max(
      0,
      Math.floor((minValue - padding) / ROUNDING_FACTOR) * ROUNDING_FACTOR
    )
    const adjustedMax = Math.ceil((maxValue + padding) / ROUNDING_FACTOR) * ROUNDING_FACTOR

    return [adjustedMin, adjustedMax]
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Stock vs Demand Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className={`${CHART_CONSTANTS.LAYOUT.HEIGHT} ${CHART_CONSTANTS.LAYOUT.WIDTH}`}
        >
          <LineChart
            data={chartData}
            margin={{
              left: CHART_CONSTANTS.MARGINS.LEFT,
              right: CHART_CONSTANTS.MARGINS.RIGHT,
              top: CHART_CONSTANTS.MARGINS.TOP,
              bottom: CHART_CONSTANTS.MARGINS.BOTTOM,
            }}
          >
            <CartesianGrid
              strokeDasharray={CHART_CONSTANTS.GRID.STROKE_DASHARRAY}
              vertical={false}
              horizontal={true}
              stroke="hsl(var(--border))"
              opacity={CHART_CONSTANTS.GRID.OPACITY}
            />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={CHART_CONSTANTS.DIMENSIONS.TICK_MARGIN}
              fontSize={CHART_CONSTANTS.DIMENSIONS.FONT_SIZE}
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              tickFormatter={(value) => value}
            />
            <YAxis
              domain={getYAxisDomain()}
              tickLine={false}
              axisLine={false}
              tickMargin={CHART_CONSTANTS.DIMENSIONS.TICK_MARGIN}
              fontSize={CHART_CONSTANTS.DIMENSIONS.FONT_SIZE}
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              tickFormatter={(value) => value.toLocaleString()}
            />
            <ChartTooltip
              cursor={{
                stroke: 'hsl(var(--muted-foreground))',
                strokeWidth: CHART_CONSTANTS.TOOLTIP.CURSOR_STROKE_WIDTH,
                strokeDasharray: CHART_CONSTANTS.TOOLTIP.CURSOR_DASHARRAY,
              }}
              content={<CustomTooltip />}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Line
              dataKey="stock"
              type="monotone"
              stroke="var(--color-stock)"
              strokeWidth={CHART_CONSTANTS.DIMENSIONS.STROKE_WIDTH}
              dot={{
                fill: 'var(--color-stock)',
                strokeWidth: 0,
                r: CHART_CONSTANTS.DIMENSIONS.DOT_RADIUS,
              }}
              activeDot={{
                r: CHART_CONSTANTS.DIMENSIONS.ACTIVE_DOT_RADIUS,
                stroke: 'var(--color-stock)',
                strokeWidth: CHART_CONSTANTS.DIMENSIONS.ACTIVE_DOT_STROKE_WIDTH,
                fill: 'hsl(var(--background))',
              }}
            />
            <Line
              dataKey="demand"
              type="monotone"
              stroke="var(--color-demand)"
              strokeWidth={CHART_CONSTANTS.DIMENSIONS.STROKE_WIDTH}
              dot={{
                fill: 'var(--color-demand)',
                strokeWidth: 0,
                r: CHART_CONSTANTS.DIMENSIONS.DOT_RADIUS,
              }}
              activeDot={{
                r: CHART_CONSTANTS.DIMENSIONS.ACTIVE_DOT_RADIUS,
                stroke: 'var(--color-demand)',
                strokeWidth: CHART_CONSTANTS.DIMENSIONS.ACTIVE_DOT_STROKE_WIDTH,
                fill: 'hsl(var(--background))',
              }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
})

StockDemandChart.displayName = 'StockDemandChart'

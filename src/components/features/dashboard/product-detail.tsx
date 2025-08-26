import { memo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge, type StatusType } from '@/components/common'
import type { Product } from '@/types/graphql'

interface ProductDetailProps {
  product: Product
  status: StatusType
}

export const ProductDetail = memo(({ product, status }: ProductDetailProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          {product.name}
          <StatusBadge status={status} />
        </CardTitle>
        <CardDescription>SKU: {product.sku}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Warehouse</p>
            <p className="text-lg font-semibold">{product.warehouse}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Product ID</p>
            <p className="text-lg font-mono">{product.id}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Current Stock</p>
            <p className="text-lg font-semibold">{product.stock.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Current Demand</p>
            <p className="text-lg font-semibold">{product.demand.toLocaleString()}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
})

ProductDetail.displayName = 'ProductDetail'

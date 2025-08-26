import { memo, useCallback } from 'react'
import { TableRow, TableCell } from '@/components/ui/table'
import { StatusBadge } from '@/components/common'
import type { Product } from '@/types/graphql'
import { getProductStatus } from './utils'

export interface ProductRowProps {
  product: Product
  onClick: (product: Product) => void
}

export const ProductRow = memo(({ product, onClick }: ProductRowProps) => {
  const status = getProductStatus(product.stock, product.demand)
  const isCritical = status === 'Critical'

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      onClick(product)
    },
    [product, onClick]
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        onClick(product)
      }
    },
    [product, onClick]
  )

  return (
    <TableRow
      className={`cursor-pointer transition-colors hover:bg-muted/50 focus:bg-muted/70 ${
        isCritical ? 'bg-red-50/50 hover:bg-red-50/70' : ''
      }`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label={`View details for ${product.name}. Press Enter to open.`}
    >
      <TableCell className="font-medium">{product.name}</TableCell>
      <TableCell className="text-muted-foreground font-mono">{product.sku}</TableCell>
      <TableCell>{product.warehouse}</TableCell>
      <TableCell className="font-medium">{product.stock.toLocaleString()}</TableCell>
      <TableCell className="font-medium">{product.demand.toLocaleString()}</TableCell>
      <TableCell>
        <StatusBadge status={status} />
      </TableCell>
    </TableRow>
  )
})

ProductRow.displayName = 'ProductRow'

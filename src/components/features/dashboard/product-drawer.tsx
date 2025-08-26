import { useCallback, memo } from 'react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { ProductDetail } from './product-detail'
import { UpdateDemandForm } from './update-demand-form'
import { TransferStockForm } from './transfer-stock-form'
import { getProductStatus } from './utils'
import type { Product } from '@/types/graphql'

interface ProductDrawerProps {
  isOpen: boolean
  onClose: () => void
  product: Product | null
}

export const ProductDrawer = memo(({ isOpen, onClose, product }: ProductDrawerProps) => {
  const handleSuccess = useCallback(() => {
    // Could add toast notifications here if needed
  }, [])

  if (!product) return null

  const status = getProductStatus(product.stock, product.demand)

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader className="pb-4">
          <SheetTitle>Product Details</SheetTitle>
          <SheetDescription>Manage inventory and demand for {product.name}</SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6 pb-6">
          <ProductDetail product={product} status={status} />
          <UpdateDemandForm product={product} onSuccess={handleSuccess} />
          <TransferStockForm product={product} onSuccess={handleSuccess} />
        </div>
      </SheetContent>
    </Sheet>
  )
})

ProductDrawer.displayName = 'ProductDrawer'

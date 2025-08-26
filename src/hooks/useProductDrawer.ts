import { useState, useCallback } from 'react'
import type { Product } from '@/types/graphql'
import { config } from '@/lib/config'

export interface UseProductDrawerReturn {
  selectedProduct: Product | null
  isDrawerOpen: boolean
  openDrawer: (product: Product) => void
  closeDrawer: () => void
}

export const useProductDrawer = (): UseProductDrawerReturn => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const openDrawer = useCallback((product: Product) => {
    setSelectedProduct(product)
    setIsDrawerOpen(true)
  }, [])

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false)
    setTimeout(() => {
      setSelectedProduct(null)
    }, config.ui.animationDuration)
  }, [])

  return {
    selectedProduct,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
  }
}

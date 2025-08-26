import { useState, useMemo, useCallback } from 'react'
import { useQuery } from '@apollo/client/react'
import { GET_PRODUCTS, GET_WAREHOUSES } from '@/graphql/queries'
import type { GetProductsData, GetWarehousesData, Product } from '@/types/graphql'
import { getProductStatus } from '@/components/features/dashboard/utils'
import { config } from '@/lib/config'

export interface ProductFilters {
  search: string
  warehouse: string
  status: string
}

export interface UseProductsReturn {
  products: Product[]
  warehouses: any[]
  totalProducts: number

  loading: boolean
  error: string | null

  // Filters
  filters: ProductFilters
  updateFilter: (key: keyof ProductFilters, value: string) => void
  clearFilters: () => void

  // Pagination
  currentPage: number
  totalPages: number
  paginatedProducts: Product[]
  setCurrentPage: (page: number) => void
}

const initialFilters: ProductFilters = {
  search: '',
  warehouse: '',
  status: '',
}

export const useProducts = (): UseProductsReturn => {
  const [filters, setFilters] = useState<ProductFilters>(initialFilters)
  const [currentPage, setCurrentPage] = useState(1)

  const {
    data: productsData,
    loading: productsLoading,
    error: productsError,
  } = useQuery<GetProductsData>(GET_PRODUCTS, {
    fetchPolicy: 'cache-and-network',
    errorPolicy: 'all',
  })

  const { data: warehousesData } = useQuery<GetWarehousesData>(GET_WAREHOUSES, {
    errorPolicy: 'all',
  })

  const filteredProducts = useMemo(() => {
    let products = productsData?.products || []

    if (filters.search) {
      const search = filters.search.toLowerCase()
      products = products.filter(
        (product) =>
          product.name.toLowerCase().includes(search) ||
          product.sku.toLowerCase().includes(search) ||
          product.id.toLowerCase().includes(search)
      )
    }

    if (filters.warehouse && filters.warehouse !== 'all') {
      products = products.filter((product) => product.warehouse === filters.warehouse)
    }

    if (filters.status && filters.status !== 'all') {
      products = products.filter((product) => {
        const status = getProductStatus(product.stock, product.demand)
        return status === filters.status
      })
    }

    return products
  }, [productsData?.products, filters])

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / config.ui.itemsPerPage)
  const startIndex = (currentPage - 1) * config.ui.itemsPerPage
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + config.ui.itemsPerPage)

  // Filter management
  const updateFilter = useCallback((key: keyof ProductFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
    setCurrentPage(1) // Reset to first page when filters change
  }, [])

  const clearFilters = useCallback(() => {
    setFilters(initialFilters)
    setCurrentPage(1)
  }, [])

  // Error handling
  const error = productsError ? `Failed to load products: ${productsError.message}` : null

  return {
    products: filteredProducts,
    warehouses: warehousesData?.warehouses || [],
    totalProducts: filteredProducts.length,

    loading: productsLoading,
    error,

    filters,
    updateFilter,
    clearFilters,

    currentPage,
    totalPages,
    paginatedProducts,
    setCurrentPage,
  }
}

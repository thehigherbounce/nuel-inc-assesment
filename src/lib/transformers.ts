import type { Product, Warehouse, KPI } from '@/types/graphql'
import { getProductStatus } from '@/components/features/dashboard/utils'

export const transformProductData = (rawProduct: any): Product => {
  if (!rawProduct) {
    throw new Error('Invalid product data')
  }

  return {
    id: rawProduct.id?.toString() || '',
    name: rawProduct.name?.trim() || '',
    sku: rawProduct.sku?.toUpperCase()?.trim() || '',
    warehouse: rawProduct.warehouse?.trim() || '',
    stock: Math.max(0, parseInt(rawProduct.stock) || 0),
    demand: Math.max(0, parseInt(rawProduct.demand) || 0),
  }
}

export const enrichProductData = (product: Product) => ({
  ...product,
  status: getProductStatus(product.stock, product.demand),
  stockLevel: product.stock / Math.max(product.demand, 1),
  isLowStock: product.stock < product.demand,
  isCritical: product.stock === 0 || (product.demand > 0 && product.stock / product.demand < 0.2),
})

export const transformWarehouseData = (rawWarehouse: any): Warehouse => {
  if (!rawWarehouse) {
    throw new Error('Invalid warehouse data')
  }

  return {
    code: rawWarehouse.code?.toString() || '',
    name: rawWarehouse.name?.trim() || '',
    city: rawWarehouse.city?.trim() || '',
    country: rawWarehouse.country?.trim() || '',
  }
}

export const transformKPIData = (rawKPI: any): KPI => {
  if (!rawKPI) {
    throw new Error('Invalid KPI data')
  }

  return {
    date: rawKPI.date || new Date().toISOString().split('T')[0],
    stock: Math.max(0, parseInt(rawKPI.stock) || 0),
    demand: Math.max(0, parseInt(rawKPI.demand) || 0),
  }
}

export const sortProducts = (
  products: Product[],
  sortBy: 'name' | 'sku' | 'stock' | 'demand' | 'status',
  order: 'asc' | 'desc' = 'asc'
) => {
  return [...products].sort((a, b) => {
    let aValue: any
    let bValue: any

    switch (sortBy) {
      case 'name':
        aValue = a.name.toLowerCase()
        bValue = b.name.toLowerCase()
        break
      case 'sku':
        aValue = a.sku
        bValue = b.sku
        break
      case 'stock':
        aValue = a.stock
        bValue = b.stock
        break
      case 'demand':
        aValue = a.demand
        bValue = b.demand
        break
      case 'status':
        aValue = getProductStatus(a.stock, a.demand)
        bValue = getProductStatus(b.stock, b.demand)
        break
      default:
        return 0
    }

    if (aValue < bValue) return order === 'asc' ? -1 : 1
    if (aValue > bValue) return order === 'asc' ? 1 : -1
    return 0
  })
}

export const filterProducts = (
  products: Product[],
  filters: {
    search?: string
    warehouse?: string
    status?: string
    minStock?: number
    maxStock?: number
  }
) => {
  return products.filter((product) => {
    if (filters.search) {
      const search = filters.search.toLowerCase()
      if (
        !product.name.toLowerCase().includes(search) &&
        !product.sku.toLowerCase().includes(search) &&
        !product.id.toLowerCase().includes(search)
      ) {
        return false
      }
    }

    if (
      filters.warehouse &&
      filters.warehouse !== 'all' &&
      product.warehouse !== filters.warehouse
    ) {
      return false
    }

    if (filters.status && filters.status !== 'all') {
      const status = getProductStatus(product.stock, product.demand)
      if (status !== filters.status) {
        return false
      }
    }

    // Stock range filters
    if (filters.minStock !== undefined && product.stock < filters.minStock) {
      return false
    }

    if (filters.maxStock !== undefined && product.stock > filters.maxStock) {
      return false
    }

    return true
  })
}

export const calculateProductStats = (products: Product[]) => {
  if (products.length === 0) {
    return {
      totalProducts: 0,
      totalStock: 0,
      totalDemand: 0,
      averageStock: 0,
      lowStockCount: 0,
      criticalStockCount: 0,
    }
  }

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0)
  const totalDemand = products.reduce((sum, p) => sum + p.demand, 0)
  const lowStockCount = products.filter((p) => p.stock < p.demand).length
  const criticalStockCount = products.filter((p) => p.stock === 0).length

  return {
    totalProducts: products.length,
    totalStock,
    totalDemand,
    averageStock: Math.round(totalStock / products.length),
    lowStockCount,
    criticalStockCount,
  }
}

// GraphQL types matching the server schema
export interface Warehouse {
  code: string
  name: string
  city: string
  country: string
}

export interface Product {
  id: string
  name: string
  sku: string
  warehouse: string
  stock: number
  demand: number
}

export interface KPI {
  date: string
  stock: number
  demand: number
}

// Query variables
export interface GetProductsVariables {
  search?: string
  status?: string
  warehouse?: string
}

export interface GetKPIsVariables {
  range: string
}

// Mutation variables
export interface UpdateDemandVariables {
  id: string
  demand: number
}

export interface TransferStockVariables {
  id: string
  from: string
  to: string
  qty: number
}

// Query result types
export interface GetProductsData {
  products: Product[]
}

export interface GetWarehousesData {
  warehouses: Warehouse[]
}

export interface GetKPIsData {
  kpis: KPI[]
}

// Mutation result types
export interface UpdateDemandData {
  updateDemand: Product
}

export interface TransferStockData {
  transferStock: Product
}

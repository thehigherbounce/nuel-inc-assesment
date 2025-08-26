import {
  warehouses,
  products,
  generateKPIs,
  updateProductDemand,
  transferProductStock,
  type Product,
  type Warehouse,
  type KPI,
} from './data'

export const resolvers = {
  Query: {
    products: (
      _: any,
      args: { search?: string; status?: string; warehouse?: string }
    ): Product[] => {
      let filteredProducts = [...products]

      // Filter by search term (name or SKU)
      if (args.search) {
        const searchLower = args.search.toLowerCase()
        filteredProducts = filteredProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(searchLower) || p.sku.toLowerCase().includes(searchLower)
        )
      }

      // Filter by warehouse
      if (args.warehouse) {
        filteredProducts = filteredProducts.filter((p) => p.warehouse === args.warehouse)
      }

      // Filter by status (low stock, high demand, etc.)
      if (args.status) {
        switch (args.status) {
          case 'low_stock':
            filteredProducts = filteredProducts.filter((p) => p.stock < p.demand)
            break
          case 'high_demand':
            filteredProducts = filteredProducts.filter((p) => p.demand > p.stock)
            break
          case 'adequate':
            filteredProducts = filteredProducts.filter((p) => p.stock >= p.demand)
            break
          default:
            break
        }
      }

      return filteredProducts
    },

    warehouses: (): Warehouse[] => warehouses,

    kpis: (_: any, args: { range: string }): KPI[] => {
      return generateKPIs(args.range)
    },
  },

  Mutation: {
    updateDemand: (_: any, args: { id: string; demand: number }): Product => {
      const updatedProduct = updateProductDemand(args.id, args.demand)
      if (!updatedProduct) {
        throw new Error(`Product with ID ${args.id} not found`)
      }
      return updatedProduct
    },

    transferStock: (
      _: any,
      args: { id: string; from: string; to: string; qty: number }
    ): Product => {
      const updatedProduct = transferProductStock(args.id, args.from, args.to, args.qty)
      if (!updatedProduct) {
        throw new Error(
          `Failed to transfer stock. Product not found, insufficient stock, or invalid warehouse.`
        )
      }
      return updatedProduct
    },
  },
}

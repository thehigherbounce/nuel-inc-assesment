import { apolloClient } from '@/lib/apollo-client'
import { GET_PRODUCTS, GET_WAREHOUSES, GET_KPIS } from '@/graphql/queries'
import { UPDATE_DEMAND, TRANSFER_STOCK } from '@/graphql/mutations'
import type {
  Product,
  Warehouse,
  KPI,
  GetProductsData,
  GetWarehousesData,
  GetKPIsData,
} from '@/types/graphql'
import type { FetchPolicy } from '@apollo/client'
import { config } from '@/lib/config'

export interface ProductFilters {
  search?: string
  status?: string
  warehouse?: string
}

export interface TransferStockParams {
  id: string
  from: string
  to: string
  qty: number
}

export interface ServiceResponse<T> {
  data: T | null
  error: string | null
  success: boolean
}

class ProductService {
  async getProducts(filters?: ProductFilters): Promise<ServiceResponse<Product[]>> {
    try {
      const { data } = await apolloClient.query<GetProductsData>({
        query: GET_PRODUCTS,
        variables: filters,
        fetchPolicy: 'cache-and-network' as FetchPolicy,
      })

      return {
        data: data?.products || [],
        error: null,
        success: true,
      }
    } catch (error) {
      return {
        data: null,
        error: this.handleError(error),
        success: false,
      }
    }
  }

  async getWarehouses(): Promise<ServiceResponse<Warehouse[]>> {
    try {
      const { data } = await apolloClient.query<GetWarehousesData>({
        query: GET_WAREHOUSES,
        fetchPolicy: 'cache-first',
      })

      return {
        data: data?.warehouses || [],
        error: null,
        success: true,
      }
    } catch (error) {
      return {
        data: null,
        error: this.handleError(error),
        success: false,
      }
    }
  }

  async getKPIs(range: string): Promise<ServiceResponse<KPI[]>> {
    try {
      const { data } = await apolloClient.query<GetKPIsData>({
        query: GET_KPIS,
        variables: { range },
        fetchPolicy: 'cache-and-network' as FetchPolicy,
      })

      return {
        data: data?.kpis || [],
        error: null,
        success: true,
      }
    } catch (error) {
      return {
        data: null,
        error: this.handleError(error),
        success: false,
      }
    }
  }

  async updateDemand(id: string, demand: number): Promise<ServiceResponse<Product>> {
    try {
      const { data } = await apolloClient.mutate<{ updateDemand: Product }>({
        mutation: UPDATE_DEMAND,
        variables: { id, demand },
        update: (cache, { data }) => {
          if (data?.updateDemand) {
            // Update the cache with the new product data
            const productId = cache.identify({ __typename: 'Product', id: data.updateDemand.id })
            if (productId) {
              cache.modify({
                id: productId,
                fields: {
                  demand: () => data.updateDemand.demand,
                },
              })
            }
          }
        },
      })

      return {
        data: data?.updateDemand || null,
        error: null,
        success: true,
      }
    } catch (error) {
      return {
        data: null,
        error: this.handleError(error),
        success: false,
      }
    }
  }

  async transferStock(params: TransferStockParams): Promise<ServiceResponse<Product>> {
    try {
      const { data } = await apolloClient.mutate<{ transferStock: Product }>({
        mutation: TRANSFER_STOCK,
        variables: params,
        refetchQueries: [
          {
            query: GET_PRODUCTS,
          },
        ],
      })

      return {
        data: data?.transferStock || null,
        error: null,
        success: true,
      }
    } catch (error) {
      return {
        data: null,
        error: this.handleError(error),
        success: false,
      }
    }
  }

  private handleError(error: any): string {
    if (config.features.enableDebugMode) {
      console.error('ProductService Error:', error)
    }

    if (error.networkError) {
      return 'Network error. Please check your connection and try again.'
    }

    if (error.graphQLErrors?.length > 0) {
      return error.graphQLErrors[0].message
    }

    return 'An unexpected error occurred. Please try again.'
  }
}

export const productService = new ProductService()
export default ProductService

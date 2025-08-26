import { memo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { LoadingSpinner, Pagination, EmptyState } from '@/components/common'
import { ProductDrawer } from './product-drawer'
import { ProductFilters } from './product-filters'
import { ProductRow } from './product-row'
import { useProducts } from '@/hooks/useProducts'
import { useProductDrawer } from '@/hooks/useProductDrawer'

/**
 * Main products table component with clean separation of concerns
 * Uses custom hooks for state management and business logic
 */
export const ProductsTable = memo(() => {
  const {
    products,
    warehouses,
    loading,
    error,
    filters,
    updateFilter,
    currentPage,
    totalPages,
    paginatedProducts,
    setCurrentPage,
  } = useProducts()

  const { selectedProduct, isDrawerOpen, openDrawer, closeDrawer } = useProductDrawer()

  // Loading state
  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-16">
          <LoadingSpinner size="lg" />
        </CardContent>
      </Card>
    )
  }

  // Error state
  if (error) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-16">
          <p className="text-muted-foreground">{error}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Products</CardTitle>
          <CardDescription>
            Manage product inventory across warehouses. Click on any row to view details and make
            updates.
          </CardDescription>

          <ProductFilters
            searchTerm={filters.search}
            selectedWarehouse={filters.warehouse}
            selectedStatus={filters.status}
            warehouses={warehouses}
            onSearchChange={(value) => updateFilter('search', value)}
            onWarehouseChange={(value) => updateFilter('warehouse', value)}
            onStatusChange={(value) => updateFilter('status', value)}
          />
        </CardHeader>

        <CardContent className="p-0">
          {products.length === 0 ? (
            <EmptyState description="No products found matching your filters." />
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>SKU</TableHead>
                      <TableHead>Warehouse</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Demand</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedProducts.map((product) => (
                      <ProductRow key={product.id} product={product} onClick={openDrawer} />
                    ))}
                  </TableBody>
                </Table>
              </div>

              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  totalItems={products.length}
                  itemsPerPage={10}
                  itemName="products"
                />
              )}
            </>
          )}
        </CardContent>
      </Card>

      <ProductDrawer isOpen={isDrawerOpen} onClose={closeDrawer} product={selectedProduct} />
    </>
  )
})

ProductsTable.displayName = 'ProductsTable'

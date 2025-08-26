import { useState, memo } from 'react'
import { useMutation, useQuery } from '@apollo/client/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { LoadingSpinner } from '@/components/common'
import { TRANSFER_STOCK } from '@/graphql/mutations'
import { GET_PRODUCTS, GET_WAREHOUSES } from '@/graphql/queries'
import type {
  Product,
  TransferStockVariables,
  TransferStockData,
  GetWarehousesData,
} from '@/types/graphql'

interface TransferStockFormProps {
  product: Product
  onSuccess: () => void
}

export const TransferStockForm = memo(({ product, onSuccess }: TransferStockFormProps) => {
  const [toWarehouse, setToWarehouse] = useState('')
  const [quantity, setQuantity] = useState('')
  const [error, setError] = useState('')

  const { data: warehousesData } = useQuery<GetWarehousesData>(GET_WAREHOUSES)

  const [transferStock, { loading }] = useMutation<TransferStockData, TransferStockVariables>(
    TRANSFER_STOCK,
    {
      onCompleted: () => {
        setError('')
        setQuantity('')
        setToWarehouse('')
        onSuccess()
      },
      onError: (err) => {
        setError(err.message)
      },
      refetchQueries: [{ query: GET_PRODUCTS }],
    }
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const qty = parseInt(quantity, 10)

    if (!toWarehouse) {
      setError('Please select a destination warehouse')
      return
    }

    if (product.warehouse === toWarehouse) {
      setError('Source and destination warehouses must be different')
      return
    }

    if (isNaN(qty) || qty <= 0) {
      setError('Please enter a valid quantity (greater than 0)')
      return
    }

    if (qty > product.stock) {
      setError('Transfer quantity cannot exceed available stock')
      return
    }

    transferStock({
      variables: {
        id: product.id,
        from: product.warehouse,
        to: toWarehouse,
        qty,
      },
    })
  }

  const warehouses = warehousesData?.warehouses || []
  const availableWarehouses = warehouses.filter((w) => w.code !== product.warehouse)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Transfer Stock</CardTitle>
        <CardDescription>Move inventory between warehouses</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="fromWarehouse" className="block text-sm font-medium mb-2">
              From Warehouse
            </label>
            <Input
              id="fromWarehouse"
              value={product.warehouse}
              disabled
              className="w-full bg-muted"
            />
          </div>

          <div>
            <label htmlFor="toWarehouse" className="block text-sm font-medium mb-2">
              To Warehouse
            </label>
            <select
              id="toWarehouse"
              value={toWarehouse}
              onChange={(e) => {
                setToWarehouse(e.target.value)
                setError('')
              }}
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select destination warehouse</option>
              {availableWarehouses.map((warehouse) => (
                <option key={warehouse.code} value={warehouse.code}>
                  {warehouse.name} ({warehouse.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="quantity" className="block text-sm font-medium mb-2">
              Quantity to Transfer
            </label>
            <Input
              id="quantity"
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => {
                setQuantity(e.target.value)
                setError('')
              }}
              placeholder={`Max: ${product.stock}`}
              className="w-full"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <Button type="submit" disabled={loading} className="w-full">
            {loading && <LoadingSpinner size="sm" className="mr-2" />}
            Transfer Stock
          </Button>
        </form>
      </CardContent>
    </Card>
  )
})

TransferStockForm.displayName = 'TransferStockForm'

import { useState, memo } from 'react'
import { useMutation } from '@apollo/client/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { LoadingSpinner } from '@/components/common'
import { UPDATE_DEMAND } from '@/graphql/mutations'
import { GET_PRODUCTS } from '@/graphql/queries'
import type { Product, UpdateDemandVariables, UpdateDemandData } from '@/types/graphql'

interface UpdateDemandFormProps {
  product: Product
  onSuccess: () => void
}

export const UpdateDemandForm = memo(({ product, onSuccess }: UpdateDemandFormProps) => {
  const [demand, setDemand] = useState(product.demand.toString())
  const [error, setError] = useState('')

  const [updateDemand, { loading }] = useMutation<UpdateDemandData, UpdateDemandVariables>(
    UPDATE_DEMAND,
    {
      onCompleted: () => {
        setError('')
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
    const newDemand = parseInt(demand, 10)

    if (isNaN(newDemand) || newDemand < 0) {
      setError('Please enter a valid demand number (0 or greater)')
      return
    }

    updateDemand({
      variables: {
        id: product.id,
        demand: newDemand,
      },
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Update Demand</CardTitle>
        <CardDescription>Adjust the demand forecast for this product</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="demand" className="block text-sm font-medium mb-2">
              New Demand
            </label>
            <Input
              id="demand"
              type="number"
              min="0"
              value={demand}
              onChange={(e) => {
                setDemand(e.target.value)
                setError('')
              }}
              placeholder="Enter new demand"
              className="w-full"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <Button type="submit" disabled={loading} className="w-full">
            {loading && <LoadingSpinner size="sm" className="mr-2" />}
            Update Demand
          </Button>
        </form>
      </CardContent>
    </Card>
  )
})

UpdateDemandForm.displayName = 'UpdateDemandForm'

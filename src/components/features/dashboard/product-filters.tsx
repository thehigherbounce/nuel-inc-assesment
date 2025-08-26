import { memo } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import type { Warehouse } from '@/types/graphql'

export interface ProductFiltersProps {
  searchTerm: string
  selectedWarehouse: string
  selectedStatus: string
  warehouses: Warehouse[]
  onSearchChange: (value: string) => void
  onWarehouseChange: (value: string) => void
  onStatusChange: (value: string) => void
}

export const ProductFilters = memo(
  ({
    searchTerm,
    selectedWarehouse,
    selectedStatus,
    warehouses,
    onSearchChange,
    onWarehouseChange,
    onStatusChange,
  }: ProductFiltersProps) => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
        <div className="space-y-2">
          <Label htmlFor="search">Search Products</Label>
          <Input
            id="search"
            placeholder="Search by name, SKU, or ID..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="warehouse-filter">Warehouse</Label>
          <Select value={selectedWarehouse} onValueChange={onWarehouseChange}>
            <SelectTrigger id="warehouse-filter" className="w-full">
              <SelectValue placeholder="All Warehouses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Warehouses</SelectItem>
              {warehouses.map((warehouse) => (
                <SelectItem key={warehouse.code} value={warehouse.code}>
                  {warehouse.name} ({warehouse.code})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status-filter">Status</Label>
          <Select value={selectedStatus} onValueChange={onStatusChange}>
            <SelectTrigger id="status-filter" className="w-full">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Healthy">Healthy</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Critical">Critical</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    )
  }
)

ProductFilters.displayName = 'ProductFilters'

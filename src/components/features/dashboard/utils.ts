import type { StatusType } from '@/components/common'

export const getProductStatus = (stock: number, demand: number): StatusType => {
  if (stock > demand) return 'Healthy'
  if (stock === demand) return 'Low'
  return 'Critical'
}

import { memo } from 'react'
import { Badge } from '@/components/ui/badge'

export type StatusType = 'Healthy' | 'Low' | 'Critical'

interface StatusBadgeProps {
  status: StatusType
}

export const StatusBadge = memo(({ status }: StatusBadgeProps) => {
  const statusConfig = {
    Healthy: {
      className: 'bg-green-100 text-green-800 hover:bg-green-100/80 border-green-200 py-1',
      emoji: '🟢',
    },
    Low: {
      className: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100/80 border-yellow-200 py-1',
      emoji: '🟡',
    },
    Critical: {
      className: 'bg-red-100 text-red-800 hover:bg-red-100/80 border-red-200 py-1',
      emoji: '🔴',
    },
  } as const

  const config = statusConfig[status]

  return (
    <Badge variant="outline" className={`font-medium ${config.className}`}>
      <span className="mr-1">{config.emoji}</span>
      {status}
    </Badge>
  )
})

StatusBadge.displayName = 'StatusBadge'

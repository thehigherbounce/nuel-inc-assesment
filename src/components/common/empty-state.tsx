import { memo, ReactNode } from 'react'

export interface EmptyStateProps {
  title?: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export const EmptyState = memo(
  ({
    title,
    description = 'No data found',
    icon,
    action,
    className = 'text-center py-12 px-4',
  }: EmptyStateProps) => {
    return (
      <div className={className}>
        {icon && <div className="flex justify-center mb-4 text-muted-foreground/50">{icon}</div>}

        {title && <h3 className="text-lg font-medium text-foreground mb-2">{title}</h3>}

        <p className="text-muted-foreground mb-4">{description}</p>

        {action && <div className="flex justify-center">{action}</div>}
      </div>
    )
  }
)

EmptyState.displayName = 'EmptyState'

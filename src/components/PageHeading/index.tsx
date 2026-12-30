import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface PageHeadingProps {
  children: ReactNode
  className?: string
}

export default function PageHeading({ children, className }: PageHeadingProps) {
  return (
    <h1
      className={cn(
        'mb-4 text-4xl font-bold tracking-tight text-ink sm:text-6xl',
        className,
      )}
    >
      {children}
    </h1>
  )
}

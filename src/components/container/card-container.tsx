import { cn } from '@/lib/utils'
import React, { ReactNode } from 'react'

interface CardContainerProps {
  size: 'small' | 'medium' | 'large'
  children: ReactNode
}

export const CardContainer = ({ children, size }: CardContainerProps) => {
  return (
    <div
      className={cn(
        'grid gap-4',
        size === 'small' && 'grid-cols-[repeat(auto-fill,minmax(120px,1fr))]',
        size === 'medium' &&
          'grid-cols-[repeat(auto-fill,minmax(160px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(200px,1fr))]',
        size === 'large' &&
          'grid-cols-[repeat(auto-fill,minmax(320px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(280px,1fr))]'
      )}
    >
      {children}
    </div>
  )
}

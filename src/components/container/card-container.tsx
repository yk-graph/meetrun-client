import React, { ReactNode } from 'react'

interface CardContainerProps {
  children: ReactNode
}

export const CardContainer = ({ children }: CardContainerProps) => {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4 sm:gap-8">
      {children}
    </div>
  )
}

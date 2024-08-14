import React, { ReactNode } from 'react'

interface CardContainerProps {
  children: ReactNode
}

export const CardContainer = ({ children }: CardContainerProps) => {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
      {children}
    </div>
  )
}

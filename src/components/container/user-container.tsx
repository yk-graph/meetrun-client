import React, { ReactNode } from 'react'

interface UserContainerProps {
  children: ReactNode
}

export const UserContainer = ({ children }: UserContainerProps) => {
  return <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-8">{children}</div>
}

'use client'

import { ReactNode } from 'react'

interface CheckboxContainerProps {
  children: ReactNode
}

export const CheckboxContainer = ({ children }: CheckboxContainerProps) => {
  return <div className="flex flex-wrap gap-2">{children}</div>
}

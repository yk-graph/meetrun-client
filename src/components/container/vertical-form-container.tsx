import { ReactNode } from 'react'

interface VerticalFormContainerProps {
  children: ReactNode
}

export const VerticalFormContainer = ({ children }: VerticalFormContainerProps) => {
  return <div className="flex flex-col gap-y-4 w-full">{children}</div>
}

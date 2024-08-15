import { ReactNode } from 'react'

interface DateSelectContainerProps {
  children: ReactNode
}

export const DateSelectContainer = ({ children }: DateSelectContainerProps) => {
  return <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4">{children}</div>
}

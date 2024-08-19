import { ReactNode } from 'react'

interface NarrowContainerProps {
  children: ReactNode
}

export const NarrowContainer = ({ children }: NarrowContainerProps) => {
  return <div className="flex flex-col gap-y-10 md:mx-auto md:w-[640px]">{children}</div>
}

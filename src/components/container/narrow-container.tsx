import { ReactNode } from 'react'

interface NarrowContainerProps {
  width?: number
  children: ReactNode
}

export const NarrowContainer = ({ width = 640, children }: NarrowContainerProps) => {
  return <div className={`flex flex-col gap-y-10 md:mx-auto md:w-[${width}px]`}>{children}</div>
}

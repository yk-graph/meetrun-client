import { ReactNode } from 'react'

import { NARROW_CONTAINER_WIDTH } from '@/constants'

interface NarrowContainerProps {
  children: ReactNode
}

export const NarrowContainer = ({ children }: NarrowContainerProps) => {
  return <div className={`flex flex-col gap-y-10 md:mx-auto md:w-[${NARROW_CONTAINER_WIDTH}px]`}>{children}</div>
}

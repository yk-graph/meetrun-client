import { ReactNode } from 'react'

interface InfoDisplayProps {
  heading: string
  children: ReactNode
}

export const InfoDisplay = ({ heading, children }: InfoDisplayProps) => {
  return (
    <>
      <div className="flex flex-col sm:flex-row w-full">
        <div className="font-bold w-32 px-2 mb-2 sm:mb-0">{heading}</div>
        <div className="flex-1 space-y-1 px-2">{children}</div>
      </div>
      <div className="h-[1px] w-full bg-slate-300 my-4" />
    </>
  )
}

import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface TermSearchRowProps {
  label: string
  alignItems?: 'start' | 'center' | 'end'
  children: ReactNode
}

export const TermSearchRow = ({ label, children, alignItems = 'start' }: TermSearchRowProps) => {
  return (
    <div
      className={cn(
        'flex flex-col md:flex-row gap-y-1',
        alignItems === 'start' && 'md:items-start',
        alignItems === 'center' && 'md:items-center',
        alignItems === 'end' && 'md:items-end'
      )}
    >
      <div className="text-sm text-slate-500 md:w-24">{label}</div>
      <div className="flex flex-wrap items-center gap-x-4 md:flex-1">{children}</div>
    </div>
  )
}

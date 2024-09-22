import { cn } from '@/lib/utils'

interface TableHeadProps {
  headerItems: {
    label: string
    width?: number
  }[]
}

export const TableHead = ({ headerItems }: TableHeadProps) => {
  return (
    <div className="h-10 w-full border border-slate-300 rounded-md px-4 flex items-center gap-4">
      {headerItems.map((item) => (
        <div
          key={item.label}
          className={cn('text-sm text-slate-500 font-bold', item.width ? `w-${item.width}` : 'flex-1 min-w-40')}
        >
          {item.label}
        </div>
      ))}
    </div>
  )
}

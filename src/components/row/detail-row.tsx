import { cn } from '@/lib/utils'

interface DetailRowProps {
  label: string
  labelSize?: 'sm' | 'md' | 'lg'
  value: string
}

export const DetailRow = ({ label, labelSize = 'sm', value }: DetailRowProps) => {
  return (
    <div className="flex flex-col md:flex-row">
      <div
        className={cn(
          labelSize === 'sm' && 'text-sm',
          labelSize === 'md' && 'text-base',
          labelSize === 'lg' && 'text-lg',
          'text-slate-500 md:w-[120px] md:leading-6'
        )}
      >
        {label}
      </div>
      <div className="flex items-center gap-4 md:flex-1">
        <div className="flex-1 w-full break-words whitespace-pre-wrap">{value}</div>
      </div>
    </div>
  )
}

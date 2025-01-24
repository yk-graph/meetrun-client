import { cn } from '@/lib/utils'

interface Props {
  height?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
}

export const LoadingDot = ({ height = 'md' }: Props) => {
  return (
    <div
      className={cn(
        'flex justify-center my-20 space-x-3 h-',
        height === 'xs' && 'h-10',
        height === 'sm' && 'h-20',
        height === 'md' && 'h-40',
        height === 'lg' && 'h-60',
        height === 'xl' && 'h-80',
      )}
    >
      <div className="animate-ping h-2 w-2 bg-slate-700 rounded-full"></div>
      <div className="animate-ping h-2 w-2 bg-slate-700 rounded-full animation-delay-200"></div>
      <div className="animate-ping h-2 w-2 bg-slate-700 rounded-full animation-delay-400"></div>
    </div>
  )
}

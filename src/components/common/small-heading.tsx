import { cn } from '@/lib/utils'

interface Props {
  title: string
  fullWidth?: boolean
}

export const SmallHeading = ({ title, fullWidth }: Props) => {
  return (
    <div className="space-y-1">
      <h3 className="text-sm text-stone-500">{title}</h3>
      <div className={cn('h-[1px] bg-stone-200', fullWidth ? 'w-full' : 'w-20')} />
    </div>
  )
}

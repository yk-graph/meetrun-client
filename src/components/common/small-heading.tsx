import { cn } from '@/lib/utils'

interface Props {
  title: string
  subTitle?: string
  color?: 'white' | 'stone'
  fullWidth?: boolean
  alignCenter?: boolean
}

export const SmallHeading = ({ title, subTitle, color = 'stone', fullWidth, alignCenter }: Props) => {
  return (
    <div className={cn('space-y-0.5', alignCenter && 'text-center')}>
      <h3 className={cn('text-sm', color === 'white' ? 'text-white' : 'text-stone-500')}>{title}</h3>
      <div
        className={cn(
          'h-[1px]',
          color === 'white' ? 'bg-white' : 'bg-stone-200',
          fullWidth ? 'w-full' : 'w-20',
          alignCenter && 'm-auto',
        )}
      />
      {subTitle && <p className={cn('text-sm font-hPro6', color === 'white' && 'text-white')}>{subTitle}</p>}
    </div>
  )
}

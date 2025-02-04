import { cn } from '@/lib/utils'

interface Props {
  containerSize?: 'sm' | 'md' | 'lg'
  topContent?: React.ReactNode
  children: React.ReactNode
}

export const PageContainer = ({ containerSize = 'md', topContent, children }: Props) => {
  return (
    <div className="flex flex-col gap-y-8 sm:gap-y-16 mb-8 sm:mb-16">
      {topContent}
      <div
        className={cn(
          containerSize === 'sm' && 's-container',
          containerSize === 'md' && 'm-container',
          containerSize === 'lg' && 'l-container',
          'mx-auto',
        )}
      >
        <div className="flex flex-col gap-y-8 sm:gap-y-16">{children}</div>
      </div>
    </div>
  )
}

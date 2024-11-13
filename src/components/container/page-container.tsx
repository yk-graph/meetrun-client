import { cn } from '@/lib/utils'

interface Props {
  size?: 'sm' | 'md' | 'lg'
  topContent?: React.ReactNode
  children: React.ReactNode
}

export const PageContainer = ({ size = 'md', topContent, children }: Props) => {
  return (
    <div className="flex flex-col gap-y-8 sm:gap-y-16 mb-8 sm:mb-16">
      {topContent}
      <div
        className={cn(
          size === 'sm' && 's-container',
          size === 'md' && 'm-container',
          size === 'lg' && 'l-container',
          'mx-auto'
        )}
      >
        {children}
      </div>
    </div>
  )
}

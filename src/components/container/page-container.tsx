import { cn } from '@/lib/utils'

interface Props {
  containersize?: 'sm' | 'md' | 'lg'
  topContent?: React.ReactNode
  children: React.ReactNode
}

export const PageContainer = ({ containersize = 'md', topContent, children }: Props) => {
  return (
    <div className="flex flex-col gap-y-8 sm:gap-y-16 mb-8 sm:mb-16">
      {topContent}
      <div
        className={cn(
          containersize === 'sm' && 's-container',
          containersize === 'md' && 'm-container',
          containersize === 'lg' && 'l-container',
          'mx-auto'
        )}
      >
        <div className="flex flex-col gap-y-8 sm:gap-y-16">{children}</div>
      </div>
    </div>
  )
}

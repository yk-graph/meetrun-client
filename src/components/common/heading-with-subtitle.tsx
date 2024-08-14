import { cn } from '@/lib/utils'

interface HeadingWithSubtitleProps {
  heading: string
  subTitle: string
  align?: 'left' | 'center' | 'right'
}

export const HeadingWithSubtitle = ({ heading, subTitle, align = 'left' }: HeadingWithSubtitleProps) => {
  return (
    <div className={cn('mb-2 md:mb-4', align === 'center' && 'text-center', align === 'right' && 'text-right')}>
      <p className="text-sm text-yellow-700">{subTitle}</p>
      <h2 className="text-xl sm:text-lg md:text-xl font-bold">{heading}</h2>
    </div>
  )
}

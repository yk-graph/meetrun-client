import { cn } from '@/lib/utils'

interface HeadingWithSubtitleAndTextProps {
  heading: string
  subTitle: string
  text: string
  align?: 'left' | 'center' | 'right'
}

export const HeadingWithSubtitleAndText = ({
  heading,
  subTitle,
  text,
  align = 'left',
}: HeadingWithSubtitleAndTextProps) => {
  return (
    <div className={cn('mb-2 md:mb-4', align === 'center' && 'text-center', align === 'right' && 'text-right')}>
      <p className="text-sm text-yellow-700">{subTitle}</p>
      <h2 className="text-xl sm:text-lg md:text-xl font-bold mb-1">{heading}</h2>
      <p className="text-gray-500 whitespace-pre-wrap">{text}</p>
    </div>
  )
}

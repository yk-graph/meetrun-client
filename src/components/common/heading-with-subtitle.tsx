import { cn } from '@/lib/utils'

interface HeadingWithSubtitleProps {
  title: string
  subtitle: string
  center?: boolean
}

const HeadingWithSubtitle = ({ title, subtitle, center = false }: HeadingWithSubtitleProps) => (
  <div className={cn(center && 'text-center', 'mb-8')}>
    <p className="text-secondary mb-1">{subtitle}</p>
    <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
  </div>
)

export default HeadingWithSubtitle

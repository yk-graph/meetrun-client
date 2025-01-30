import { cn } from '@/lib/utils'

interface Props {
  minmax: 40 | 80 | 120 | 160 | 200 | 240 | 280 | 320 | 360 | 420 | 480
  gap: 4 | 6 | 8 | 10 | 12
  align?: 'center' | 'start' | 'end'
  children: React.ReactNode
}

export const GridContainer = ({ minmax, gap, align, children }: Props) => {
  return (
    <div
      className={cn(
        'grid',
        gap === 4 && 'gap-4',
        gap === 6 && 'gap-6',
        gap === 8 && 'gap-8',
        gap === 10 && 'gap-10',
        gap === 12 && 'gap-12',
        align === 'center' && 'items-center',
        align === 'start' && 'items-start',
        align === 'end' && 'items-end',
        minmax === 40 && 'grid-cols-[repeat(auto-fill,minmax(40px,1fr))]',
        minmax === 80 && 'grid-cols-[repeat(auto-fill,minmax(80px,1fr))]',
        minmax === 120 && 'grid-cols-[repeat(auto-fill,minmax(120px,1fr))]',
        minmax === 160 && 'grid-cols-[repeat(auto-fill,minmax(160px,1fr))]',
        minmax === 200 && 'grid-cols-[repeat(auto-fill,minmax(200px,1fr))]',
        minmax === 240 && 'grid-cols-[repeat(auto-fill,minmax(240px,1fr))]',
        minmax === 280 && 'grid-cols-[repeat(auto-fill,minmax(280px,1fr))]',
        minmax === 320 && 'grid-cols-[repeat(auto-fill,minmax(320px,1fr))]',
        minmax === 360 &&
          'grid-cols-[repeat(auto-fill,minmax(343px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(360px,1fr))]',
        minmax === 420 &&
          'grid-cols-[repeat(auto-fill,minmax(343px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(420px,1fr))]',
        minmax === 480 &&
          'grid-cols-[repeat(auto-fill,minmax(343px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(480px,1fr))]',
      )}
    >
      {children}
    </div>
  )
}

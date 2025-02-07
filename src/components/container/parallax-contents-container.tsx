import { cn } from '@/lib/utils'

interface Props {
  title: string
  height: 320 | 480 | 640 | 'full'
  children: React.ReactNode
}

export const ParallaxContentsContainer = ({ title, height, children }: Props) => {
  return (
    <section
      className={cn('relative w-full', {
        'h-[320px]': height === 320,
        'h-[480px]': height === 480,
        'h-[640px]': height === 640,
        'h-svh': height === 'full',
      })}
    >
      <div className="absolute z-10 inset-0 bg-black/25" />
      <div className="absolute z-10 inset-0 m-auto h-fit w-fit flex flex-col items-center l-container gap-y-1">
        <h3 className="text-lg text-white text-center">{title}</h3>
        <div className="h-[1px] w-20 bg-white" />
        {children}
      </div>
    </section>
  )
}

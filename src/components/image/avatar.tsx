import * as React from 'react'
import Image from 'next/image'

import { cn } from '@/lib/utils'

interface Props {
  src: string
  alt: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
  pointer?: boolean
  scale?: boolean
}

const Avatar = React.forwardRef<HTMLImageElement, Props>(({ src, alt, size = 'sm', pointer, scale }, ref) => {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-full',
        size === 'xs' && 'w-8 h-8',
        size === 'sm' && 'w-10 h-10',
        size === 'md' && 'w-12 h-12',
        size === 'lg' && 'w-16 h-16',
        size === 'xl' && 'w-20 h-20',
        size === '2xl' && 'w-[120px] h-[120px]',
        size === '3xl' && 'w-40 h-40'
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100%"
        className={cn(
          'object-cover',
          pointer && 'cursor-pointer',
          scale && 'hover:scale-110 transition duration-300 ease-in-out'
        )}
        ref={ref}
      />
    </div>
  )
})

Avatar.displayName = 'Avatar'

export { Avatar }

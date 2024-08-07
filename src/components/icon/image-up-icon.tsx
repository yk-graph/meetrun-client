'use client'

import { ImageUp } from 'lucide-react'

import { IconSize } from '@/enums'
import { cn } from '@/lib/utils'
import { useEditModal } from '@/stores'

interface ImageUpIconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'black'
}

export const ImageUpIcon = ({ className, size = 'md', color = 'white' }: ImageUpIconProps) => {
  const { onOpen } = useEditModal()

  return (
    <ImageUp
      className={cn(color === 'white' ? 'text-white' : 'text-slate-700', IconSize[size], 'cursor-pointer', className)}
      onClick={onOpen}
    />
  )
}

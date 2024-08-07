'use client'

import { FaTwitter } from 'react-icons/fa'

import { IconSize } from '@/enums'
import { cn } from '@/lib/utils'
import { useEditModal } from '@/stores'

interface TwitterIconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'black'
}

export const TwitterIcon = ({ className, size = 'md', color = 'white' }: TwitterIconProps) => {
  const { onOpen } = useEditModal()

  return (
    <FaTwitter
      className={cn(color === 'white' ? 'text-white' : 'text-slate-700', IconSize[size], 'cursor-pointer', className)}
      onClick={onOpen}
    />
  )
}

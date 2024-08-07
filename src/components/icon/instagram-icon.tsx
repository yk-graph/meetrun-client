'use client'

import { FaInstagram } from 'react-icons/fa'

import { IconSize } from '@/enums'
import { cn } from '@/lib/utils'
import { useEditModal } from '@/stores'

interface InstagramIconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'black'
}

export const InstagramIcon = ({ className, size = 'md', color = 'white' }: InstagramIconProps) => {
  const { onOpen } = useEditModal()

  return (
    <FaInstagram
      className={cn(color === 'white' ? 'text-white' : 'text-slate-700', IconSize[size], 'cursor-pointer', className)}
      onClick={onOpen}
    />
  )
}

'use client'

import { FaFacebook } from 'react-icons/fa'

import { IconSize } from '@/enums'
import { cn } from '@/lib/utils'
import { useEditModal } from '@/stores'

interface FacebookIconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'black'
}

export const FacebookIcon = ({ className, size = 'md', color = 'white' }: FacebookIconProps) => {
  const { onOpen } = useEditModal()

  return (
    <FaFacebook
      className={cn(color === 'white' ? 'text-white' : 'text-slate-700', IconSize[size], 'cursor-pointer', className)}
      onClick={onOpen}
    />
  )
}

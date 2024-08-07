'use client'

import { Pencil } from 'lucide-react'

import { IconSize } from '@/enums'
import { cn } from '@/lib/utils'
import { useEditModal } from '@/stores'

interface PencilIconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'black'
}

export const PencilIcon = ({ className, size = 'md', color = 'white' }: PencilIconProps) => {
  const { onOpen } = useEditModal()

  return (
    <Pencil
      className={cn(color === 'white' ? 'text-white' : 'text-slate-700', IconSize[size], 'cursor-pointer', className)}
      onClick={onOpen}
    />
  )
}

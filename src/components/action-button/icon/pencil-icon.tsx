'use client'

import { ReactNode } from 'react'
import { Pencil } from 'lucide-react'

import { IconSize } from '@/enums'
import { cn } from '@/lib/utils'
import { useEditModal } from '@/stores'

interface PencilIconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'black'
  modalContent?: ReactNode
}

export const PencilIcon = ({ className, size = 'md', color = 'white', modalContent }: PencilIconProps) => {
  const { onOpen, setContent } = useEditModal()

  const handleOpen = () => {
    onOpen()
    setContent(modalContent)
  }

  return (
    <Pencil
      className={cn(color === 'white' ? 'text-white' : 'text-slate-700', IconSize[size], 'cursor-pointer', className)}
      onClick={handleOpen}
    />
  )
}

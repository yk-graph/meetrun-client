'use client'

import { ReactNode } from 'react'
import { ImageUp } from 'lucide-react'

import { IconSize } from '@/enums'
import { cn } from '@/lib/utils'
import { useEditModal } from '@/stores'

interface ImageUpIconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'black'
  modalContent?: ReactNode
}

export const ImageUpIcon = ({ className, size = 'md', color = 'white', modalContent }: ImageUpIconProps) => {
  const { onOpen, setContent } = useEditModal()

  const handleOpen = () => {
    onOpen()
    setContent(modalContent)
  }

  return (
    <ImageUp
      className={cn(color === 'white' ? 'text-white' : 'text-slate-700', IconSize[size], 'cursor-pointer', className)}
      onClick={handleOpen}
    />
  )
}

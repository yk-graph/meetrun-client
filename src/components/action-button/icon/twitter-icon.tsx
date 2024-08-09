'use client'

import { ReactNode } from 'react'
import { FaTwitter } from 'react-icons/fa'

import { IconSize } from '@/enums'
import { cn } from '@/lib/utils'
import { useEditModal } from '@/stores'

interface TwitterIconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'black'
  modalContent?: ReactNode
}

export const TwitterIcon = ({ className, size = 'md', color = 'white', modalContent }: TwitterIconProps) => {
  const { onOpen, setContent } = useEditModal()

  const handleOpen = () => {
    onOpen()
    setContent(modalContent)
  }

  return (
    <FaTwitter
      className={cn(color === 'white' ? 'text-white' : 'text-slate-700', IconSize[size], 'cursor-pointer', className)}
      onClick={handleOpen}
    />
  )
}

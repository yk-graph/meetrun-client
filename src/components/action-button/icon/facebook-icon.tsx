'use client'

import { ReactNode } from 'react'
import { FaFacebook } from 'react-icons/fa'

import { IconSize } from '@/enums'
import { cn } from '@/lib/utils'
import { useEditModal } from '@/stores'

interface FacebookIconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'black'
  modalContent?: ReactNode
}

export const FacebookIcon = ({ className, size = 'md', color = 'white', modalContent }: FacebookIconProps) => {
  const { onOpen, setContent } = useEditModal()

  const handleOpen = () => {
    onOpen()
    setContent(modalContent)
  }

  return (
    <FaFacebook
      className={cn(color === 'white' ? 'text-white' : 'text-slate-700', IconSize[size], 'cursor-pointer', className)}
      onClick={handleOpen}
    />
  )
}

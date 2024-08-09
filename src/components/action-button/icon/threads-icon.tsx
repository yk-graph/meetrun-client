'use client'

import { ReactNode } from 'react'
import { FaThreads } from 'react-icons/fa6'

import { IconSize } from '@/enums'
import { cn } from '@/lib/utils'
import { useEditModal } from '@/stores'

interface ThreadsIconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'black'
  modalContent?: ReactNode
}

export const ThreadsIcon = ({ className, size = 'md', color = 'white', modalContent }: ThreadsIconProps) => {
  const { onOpen, setContent } = useEditModal()

  const handleOpen = () => {
    onOpen()
    setContent(modalContent)
  }

  return (
    <FaThreads
      className={cn(color === 'white' ? 'text-white' : 'text-slate-700', IconSize[size], 'cursor-pointer', className)}
      onClick={handleOpen}
    />
  )
}

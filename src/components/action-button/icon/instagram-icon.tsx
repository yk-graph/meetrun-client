'use client'

import { ReactNode } from 'react'
import { FaInstagram } from 'react-icons/fa'

import { IconSize } from '@/enums'
import { cn } from '@/lib/utils'
import { useEditModal } from '@/stores'

interface InstagramIconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'black'
  href?: string // hrefのPropsがある場合は onClick で発火する処理をさせないで外部リンクに飛ばす
  modalContent?: ReactNode
}

export const InstagramIcon = ({ className, size = 'md', color = 'white', href, modalContent }: InstagramIconProps) => {
  const { onOpen, setContent } = useEditModal()

  const handleOpen = () => {
    onOpen()
    setContent(modalContent)
  }

  if (modalContent && !href) {
    return (
      <FaInstagram
        className={cn(color === 'white' ? 'text-white' : 'text-slate-700', IconSize[size], 'cursor-pointer', className)}
        onClick={handleOpen}
      />
    )
  }

  if (!modalContent && href) {
    return (
      <a href={href} target="_blank" rel="noreferrer">
        <FaInstagram
          className={cn(
            color === 'white' ? 'text-white' : 'text-slate-700',
            IconSize[size],
            'cursor-pointer',
            className
          )}
        />
      </a>
    )
  }

  if (!modalContent) {
    return (
      <FaInstagram
        className={cn(color === 'white' ? 'text-white/50' : 'text-slate-700/50', IconSize[size], className)}
      />
    )
  }
}

'use client'

import { ReactNode } from 'react'

import { Dialog } from '@/components/ui/dialog'

interface Props {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
}

export const ModalBaseContainer = ({ isOpen, onClose, children }: Props) => {
  // openのフラグがfalseになったらonCloseを実行する
  const onChange = (open: boolean) => {
    if (!open) {
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onChange}>
      {children}
    </Dialog>
  )
}

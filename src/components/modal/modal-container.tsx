'use client'

import { ReactNode } from 'react'

import { Dialog, DialogContent } from '@/components/ui/dialog'

interface ModalContainerProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
}

export const ModalContainer = ({ isOpen, onClose, children }: ModalContainerProps) => {
  // openのフラグがfalseになったらonCloseを実行する
  const onChange = (open: boolean) => {
    if (!open) {
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onChange}>
      <DialogContent className="max-h-[80%] overflow-y-auto">
        <div>{children}</div>
      </DialogContent>
    </Dialog>
  )
}

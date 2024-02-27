'use client'

import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog'

interface MoldalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
}

export const Modal = ({ isOpen, onClose, children }: MoldalProps) => {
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

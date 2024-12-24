'use client'

import { Dialog } from '@/components/ui/dialog'
import { useAuthModal } from '@/stores'

export const AuthModalProvider = () => {
  const { isOpen, onOpen, onClose, content } = useAuthModal()

  const onChange = (open: boolean) => {
    if (open) {
      onOpen()
    } else {
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onChange}>
      {content}
    </Dialog>
  )
}

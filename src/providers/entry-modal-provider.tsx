'use client'

import { EventModal } from '@/components/modal'
import { Dialog } from '@/components/ui/dialog'
import { useEntryModal } from '@/stores'

export const EntryModalProvider = () => {
  const { isOpen, onOpen, onClose, content } = useEntryModal()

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

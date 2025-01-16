'use client'

import { EventSearchModal } from '@/components/modal'
import { Dialog } from '@/components/ui/dialog'
import { useEventSearchModal } from '@/stores'

export const EventSearchModalProvider = () => {
  const { isOpen, onOpen, onClose } = useEventSearchModal()

  const onChange = (open: boolean) => {
    if (open) {
      onOpen()
    } else {
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onChange}>
      <EventSearchModal />
    </Dialog>
  )
}
